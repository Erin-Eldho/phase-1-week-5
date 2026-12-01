export type Route = {
    path: string;
    component: (params: Record<string, string>) => HTMLElement;
};

type RouteState = {
    path: string;
    params: Record<string, string>;
    component: Route["component"] | null;
};

type RouteAction = {
    type: "SET_ROUTE";
    payload: RouteState;
};

type Store = {
    dispatch: (action: RouteAction) => void;
};

type MatchedRoute = {
    path: string;
    component: Route["component"];
    params: Record<string, string>;
};

export function createRouter(store: Store) {
    const routes: Route[] = [];

    function register(path: string, component: Route["component"]): void {
        routes.push({ path, component });
    }

    function matchRoute(pathname: string): MatchedRoute | null {
        const currentSegments = pathname.split("/").filter(Boolean);
        
        for (const route of routes) {
            const routeSegments = route.path.split("/").filter(Boolean);
            
            if (currentSegments.length !== routeSegments.length) {
                continue;
            }
            const params: Record<string, string> = {};
            let isMatch = true;
            
            for (let i = 0; i < routeSegments.length; i++) {
                const routeSegment = routeSegments[i];
                const currentSegment = currentSegments[i];
                
                if (routeSegment.startsWith(":")) {
                    const paramName = routeSegment.slice(1);
                    params[paramName] = decodeURIComponent(currentSegment);
                } else if (routeSegment !== currentSegment) {
                    isMatch = false;
                    break;
                }
            }

            if (isMatch) {
                return {
                    path: route.path,
                    component: route.component,
                    params
                };
            }
        }
        return null;
    }

    function renderRoute(pathname: string): void {
        const matchedRoute = matchRoute(pathname);

        if (!matchedRoute) {
            store.dispatch({
                type: "SET_ROUTE",
                payload: {
                    path: pathname,
                    params: {},
                    component: null
                }
            });
            return;
        }

        store.dispatch({
            type: "SET_ROUTE",
            payload: {
                path: pathname,
                params: matchedRoute.params,
                component: matchedRoute.component
            }
        });
    }

    function navigate(path: string, params?: Record<string, string>): void {
        let targetPath = path;

        if (params) {
            for (const [key, value] of Object.entries(params)) {
                targetPath = targetPath.replace(`:${key}`, encodeURIComponent(value));
            }
        }

        window.history.pushState({}, "", targetPath);
        renderRoute(window.location.pathname);
    }

    function handlePopState(): void {
        renderRoute(window.location.pathname);
    }

    function initRouter(): void {
        window.addEventListener("popstate", handlePopState);

        if (window.location.pathname === "/") {
            navigate("/home");
        } else {
            renderRoute(window.location.pathname);
        }
    }

    return {
        register,
        navigate,
        initRouter
    };
}
