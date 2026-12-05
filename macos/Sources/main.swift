// Carnet de français — ứng dụng macOS bọc trang web tĩnh (thư mục site/ trong Resources) bằng WKWebView.
import AppKit
import WebKit

let kLastRoute = "lastRoute"
let kRepoURL = URL(string: "https://github.com/jncmtam/carnet-de-francais")!
let kWebURL = URL(string: "https://jncmtam.github.io/carnet-de-francais/")!

/// Script chèn vào trang: nhớ trang đang xem, và chuyển clipboard sang NSPasteboard.
let bridgeJS = """
(function(){
  function post(m){ try { window.webkit.messageHandlers.native.postMessage(m); } catch(e){} }
  window.addEventListener('hashchange', function(){ post({type:'route', hash:location.hash}); });
  try {
    var cb = navigator.clipboard || {};
    var write = function(t){ post({type:'copy', text:String(t)}); return Promise.resolve(); };
    if (navigator.clipboard) { navigator.clipboard.writeText = write; }
    else { Object.defineProperty(navigator, 'clipboard', {value:{writeText:write}}); }
  } catch(e){}
  document.documentElement.classList.add('in-mac-app');
})();
"""

final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, NSWindowDelegate {
    var window: NSWindow!
    var web: WKWebView!
    var siteDir: URL!

    func applicationDidFinishLaunching(_ note: Notification) {
        guard let dir = Bundle.main.resourceURL?.appendingPathComponent("site", isDirectory: true),
              FileManager.default.fileExists(atPath: dir.appendingPathComponent("index.html").path) else {
            let a = NSAlert(); a.messageText = "Không tìm thấy nội dung trang"; a.informativeText = "Thư mục site/ bị thiếu trong gói ứng dụng. Hãy build lại bằng macos/build.sh."; a.runModal()
            NSApp.terminate(nil); return
        }
        siteDir = dir.absoluteURL

        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        if #available(macOS 12.3, *) { config.preferences.isElementFullscreenEnabled = true }
        let ucc = WKUserContentController()
        ucc.addUserScript(WKUserScript(source: bridgeJS, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        ucc.add(self, name: "native")
        config.userContentController = ucc

        web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.allowsBackForwardNavigationGestures = true
        web.allowsMagnification = true
        web.setValue(false, forKey: "drawsBackground") // tránh chớp trắng ở chế độ tối
        if #available(macOS 13.3, *) { web.isInspectable = true }

        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1280, height: 860),
                          styleMask: [.titled, .closable, .miniaturizable, .resizable],
                          backing: .buffered, defer: false)
        window.title = "Carnet de français"
        window.minSize = NSSize(width: 420, height: 520)
        window.contentView = web
        window.delegate = self
        window.tabbingMode = .disallowed
        window.center()
        window.setFrameAutosaveName("CarnetMainWindow")
        window.makeKeyAndOrderFront(nil)

        buildMenu()
        loadPage(hash: UserDefaults.standard.string(forKey: kLastRoute))
        NSApp.activate(ignoringOtherApps: true)
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }

    // MARK: - Page loading
    func loadPage(hash: String?) {
        let index = siteDir.appendingPathComponent("index.html").absoluteURL
        var target = index
        if let h = hash, h.count > 1, let u = URL(string: index.absoluteString + h) { target = u }
        web.loadFileURL(target, allowingReadAccessTo: siteDir.absoluteURL)
    }
    func go(_ route: String) {
        web.evaluateJavaScript("location.hash = '\(route)'", completionHandler: nil)
    }

    // MARK: - JS bridge
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let body = m.body as? [String: Any], let type = body["type"] as? String else { return }
        switch type {
        case "route":
            if let h = body["hash"] as? String { UserDefaults.standard.set(h, forKey: kLastRoute) }
        case "copy":
            let pb = NSPasteboard.general; pb.clearContents(); pb.setString(body["text"] as? String ?? "", forType: .string)
        default: break
        }
    }

    // MARK: - Links: giữ trang nội bộ trong app, mở link ngoài bằng trình duyệt mặc định
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url else { decisionHandler(.cancel); return }
        if url.isFileURL || url.scheme == "about" { decisionHandler(.allow); return }
        NSWorkspace.shared.open(url)
        decisionHandler(.cancel)
    }
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url { NSWorkspace.shared.open(url) }
        return nil
    }
    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let a = NSAlert(); a.messageText = message; a.runModal(); completionHandler()
    }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { log("web content terminated"); webView.reload() }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        log("loaded \(webView.url?.lastPathComponent ?? "-")")
    }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { log("fail \(error)") }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) { log("provisional fail \(error)") }
    func log(_ s: String) { if ProcessInfo.processInfo.environment["CARNET_DEBUG"] != nil { FileHandle.standardError.write((s + "\n").data(using: .utf8)!) } }

    // MARK: - Menu actions
    @objc func goHome() { go("tong-quan") }
    @objc func goMap() { go("ban-do") }
    @objc func goRoadmap() { go("lo-trinh") }
    @objc func goProgress() { go("tien-do") }
    @objc func goPractice() { go("luyen-tap") }
    @objc func goExams() { go("delf-dalf") }
    @objc func goLibrary() { go("thu-vien") }
    @objc func focusSearch() { web.evaluateJavaScript("var q=document.getElementById('q'); if(q){q.focus(); q.select();}", completionHandler: nil) }
    @objc func goBack() { web.goBack() }
    @objc func goForward() { web.goForward() }
    @objc func reloadPage() { web.reload() }
    @objc func zoomIn() { web.pageZoom = min(web.pageZoom + 0.1, 2.0) }
    @objc func zoomOut() { web.pageZoom = max(web.pageZoom - 0.1, 0.6) }
    @objc func zoomReset() { web.pageZoom = 1.0 }
    @objc func openRepo() { NSWorkspace.shared.open(kRepoURL) }
    @objc func openWeb() { NSWorkspace.shared.open(kWebURL) }

    func buildMenu() {
        let main = NSMenu()
        func item(_ t: String, _ a: Selector?, _ k: String = "", _ mods: NSEvent.ModifierFlags = [.command], target: AnyObject? = nil) -> NSMenuItem {
            let i = NSMenuItem(title: t, action: a, keyEquivalent: k); i.keyEquivalentModifierMask = mods; if let target = target { i.target = target }; return i
        }
        func sub(_ title: String, _ items: [NSMenuItem]) -> NSMenuItem {
            let top = NSMenuItem(); let m = NSMenu(title: title); items.forEach { m.addItem($0) }; top.submenu = m; main.addItem(top); return top
        }
        let appName = "Carnet de français"
        _ = sub(appName, [
            item("Giới thiệu \(appName)", #selector(NSApplication.orderFrontStandardAboutPanel(_:)), ""),
            .separator(),
            item("Ẩn \(appName)", #selector(NSApplication.hide(_:)), "h"),
            item("Ẩn ứng dụng khác", #selector(NSApplication.hideOtherApplications(_:)), "h", [.command, .option]),
            item("Hiện tất cả", #selector(NSApplication.unhideAllApplications(_:)), ""),
            .separator(),
            item("Thoát \(appName)", #selector(NSApplication.terminate(_:)), "q")
        ])
        _ = sub("Sửa", [
            item("Hoàn tác", Selector(("undo:")), "z"),
            item("Làm lại", Selector(("redo:")), "z", [.command, .shift]),
            .separator(),
            item("Cắt", #selector(NSText.cut(_:)), "x"),
            item("Sao chép", #selector(NSText.copy(_:)), "c"),
            item("Dán", #selector(NSText.paste(_:)), "v"),
            item("Chọn tất cả", #selector(NSText.selectAll(_:)), "a"),
            .separator(),
            item("Tìm trong hệ thống", #selector(focusSearch), "f", target: self)
        ])
        _ = sub("Xem", [
            item("Tải lại", #selector(reloadPage), "r", target: self),
            .separator(),
            item("Phóng to", #selector(zoomIn), "=", target: self),
            item("Thu nhỏ", #selector(zoomOut), "-", target: self),
            item("Cỡ thật", #selector(zoomReset), "0", target: self),
            .separator(),
            item("Toàn màn hình", #selector(NSWindow.toggleFullScreen(_:)), "f", [.command, .control])
        ])
        _ = sub("Đi tới", [
            item("Tổng quan", #selector(goHome), "1", target: self),
            item("Bản đồ tư duy", #selector(goMap), "2", target: self),
            item("Lộ trình", #selector(goRoadmap), "3", target: self),
            item("Tiến độ của tôi", #selector(goProgress), "4", target: self),
            item("Phòng luyện tập", #selector(goPractice), "5", target: self),
            item("DELF / DALF", #selector(goExams), "6", target: self),
            item("Thư viện tài nguyên", #selector(goLibrary), "7", target: self),
            .separator(),
            item("Quay lại", #selector(goBack), "[", target: self),
            item("Tiến tới", #selector(goForward), "]", target: self)
        ])
        let win = sub("Cửa sổ", [
            item("Thu nhỏ xuống Dock", #selector(NSWindow.performMiniaturize(_:)), "m"),
            item("Phóng to cửa sổ", #selector(NSWindow.performZoom(_:)), "")
        ])
        NSApp.windowsMenu = win.submenu
        let help = sub("Trợ giúp", [
            item("Mở bản web", #selector(openWeb), "", target: self),
            item("Mã nguồn trên GitHub", #selector(openRepo), "", target: self)
        ])
        NSApp.helpMenu = help.submenu
        NSApp.mainMenu = main
    }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
