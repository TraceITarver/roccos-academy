import UIKit
import Capacitor

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private let cream = UIColor(red: 247/255, green: 244/255, blue: 236/255, alpha: 1)
    private weak var splashOverlay: UIView?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }
        window = UIWindow(windowScene: windowScene)
        window?.backgroundColor = cream
        let bridge = CAPBridgeViewController()
        bridge.view.backgroundColor = cream
        window?.rootViewController = bridge
        window?.makeKeyAndVisible()
        bridge.webView?.isOpaque = false
        bridge.webView?.backgroundColor = cream
        bridge.webView?.scrollView.backgroundColor = cream
        lockWebScroll(bridge)
        showSplash(on: bridge)
        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
        DispatchQueue.main.async { [weak self] in self?.lockWebScroll(bridge) }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { [weak self] in self?.lockWebScroll(bridge) }
    }

    func sceneDidBecomeActive(_ scene: UIScene) {
        if let bridge = window?.rootViewController as? CAPBridgeViewController {
            lockWebScroll(bridge)
        }
    }

    private func lockWebScroll(_ bridge: CAPBridgeViewController) {
        guard let scroll = bridge.webView?.scrollView else { return }
        scroll.isScrollEnabled = false
        scroll.bounces = false
        scroll.alwaysBounceVertical = false
        scroll.contentInsetAdjustmentBehavior = .never
        scroll.contentInset = .zero
        scroll.scrollIndicatorInsets = .zero
        if scroll.contentOffset != .zero { scroll.setContentOffset(.zero, animated: false) }
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }

    private func showSplash(on bridge: CAPBridgeViewController) {
        guard let window else { return }
        let overlay = UIView(frame: window.bounds)
        overlay.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        overlay.backgroundColor = cream
        let imageView = UIImageView(image: UIImage(named: "Splash"))
        imageView.contentMode = .scaleAspectFit
        imageView.translatesAutoresizingMaskIntoConstraints = false
        overlay.addSubview(imageView)
        NSLayoutConstraint.activate([
            imageView.leadingAnchor.constraint(equalTo: overlay.leadingAnchor),
            imageView.trailingAnchor.constraint(equalTo: overlay.trailingAnchor),
            imageView.topAnchor.constraint(equalTo: overlay.topAnchor),
            imageView.bottomAnchor.constraint(equalTo: overlay.bottomAnchor)
        ])
        window.addSubview(overlay)
        splashOverlay = overlay
        waitForContent(bridge: bridge, attempt: 0)
    }

    private func waitForContent(bridge: CAPBridgeViewController, attempt: Int) {
        let loaded = bridge.webView?.isLoading == false && (bridge.webView?.estimatedProgress ?? 0) >= 1 && attempt >= 12
        if loaded || attempt >= 40 {
            hideSplash()
            return
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) { [weak self] in
            self?.waitForContent(bridge: bridge, attempt: attempt + 1)
        }
    }

    private func hideSplash() {
        guard let overlay = splashOverlay else { return }
        splashOverlay = nil
        UIView.animate(withDuration: 0.18, animations: { overlay.alpha = 0 }) { _ in
            overlay.removeFromSuperview()
        }
    }
}
