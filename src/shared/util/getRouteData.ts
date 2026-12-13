import type { RouteObject } from 'react-router-dom';
import appRoutes from '@/app/config/route/Route';

/**
 *
 * @param routePath
 * @param routes
 * @returns
 */
function getRouteData(routePath: string, routes: RouteObject[] = appRoutes): RouteObject | undefined {

  for (const route of routes) {
    if (route.path === routePath) {
      return route;
    }
  }

  return undefined;
}

export default getRouteData;
