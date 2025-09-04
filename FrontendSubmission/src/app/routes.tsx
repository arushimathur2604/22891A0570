import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ShortenerPage from '../pages/ShortenerPage'
import StatsPage from '../pages/StatsPage'
import Redirector from '../pages/Redirector'
import App from '../App'

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            { index: true, element: <ShortenerPage /> },
            { path: 'stats', element: <StatsPage /> },
            { path: ':shortcode', element: <Redirector /> }
        ]
    }
])

export default function Routes() {
    return <RouterProvider router={router} />
}
