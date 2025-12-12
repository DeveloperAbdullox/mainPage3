import Header from "./components/header/component.jsx"
import BreadCrumb from "./components/breadCrumb/component.jsx"
import PageTitle from "./components/pageTItle/component.jsx"
import Filter from "./components/filter/component.jsx"
import Description from "./components/description/component.jsx"

export default function App () {
  return (
    <div>
        <Header/>
        <BreadCrumb/>
        <div style={{display: "flex"}}>
          <PageTitle/>
          <Description/>
        </div>
        <Filter/>
    </div>
  )
}