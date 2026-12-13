import { Suspense, useEffect } from 'react';
import { BrowserRouter, useLocation, useRoutes } from 'react-router-dom';
import appRoutes from './config/route/Route';
import getRouteData from '@/shared/util/getRouteData';
import siteConfig from '@/app/config/SiteConfig';
import '@/app/App.css';

function App() {
    const AppRoutes = () => {
        return useRoutes(appRoutes);
    }

    const WebsiteTitle = () => {
        const location = useLocation();

        useEffect(() => {
            const route = getRouteData(location.pathname);
            const pageName = route?.id && route.id !== 'root'
                ? route.id.charAt(0).toUpperCase() + route.id.slice(1)
                : null;

            document.title = `${siteConfig.author} - ${pageName}`;
        }, [location.pathname]);

        return null;
    }

    const WebsiteFavicon = () => {
        return <link rel="icon" type="image/svg+xml" href="/images/photos/avatar_placeholder.png" />
    }

  return (
      <BrowserRouter>
          <WebsiteFavicon/>
          <WebsiteTitle/>
          <Suspense>
              <AppRoutes/>
          </Suspense>
    </BrowserRouter>
  );
}

export default App;
