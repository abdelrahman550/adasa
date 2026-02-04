import Footer from '../components/Footer'
import MainPageArticles from './pages components/Main Page/MainPageArticles'
import MainPageDiscoverSection from './pages components/Main Page/MainPageDiscoverSection'
import MainPageHeader from './pages components/Main Page/MainPageHeader'
import MainPageLatestArticles from './pages components/Main Page/MainPageLatestArticles'
import MainPageSubscribeSec from './pages components/Main Page/MainPageSubscribeSec'

export default function MainPage() {
  return (
    <>
    <MainPageHeader />
    <MainPageArticles />
    <MainPageDiscoverSection />
    <MainPageLatestArticles />
    <MainPageSubscribeSec />
    <Footer />
    </>
  )
}
