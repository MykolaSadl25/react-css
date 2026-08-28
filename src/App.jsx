import './App.css'
import students from "./students.json"
import Title from './component/Title/Title'
import Text from './component/Text/Text'
import UserList from "./component/UserList/UserList"
import products from "./products.json"
import ProductList from './component/ProductList/ProductList'
function App() {

  return (
    <>
    <ProductList products={products}/>

    {/* <Title></Title>
    <Text></Text>
    <UserList students={students}></UserList> */}
{/* вбудовані стилі */}

    {/* <h1 style={{color:"red", fontSize:100}}>Hello World</h1>
    <ul style={{display:"flex", justifyContent:"center", flexWrap:'wrap', gap:50}}>{students.map(({id,name,age,course,group,averageGrade,isActive})=>{
      return(
        <li key={id} style={isActive?{backgroundColor:'red'}:{backgroundColor:'grey'}} >
          <h2>Name:{name}</h2>
          <p>Age:{age}</p>
          <p>Course:{course}</p>
          <p>Group:{group}</p>
          <p>Average Grade:{averageGrade}</p>
          <p>Status:{isActive?"Online":"Offline"}</p>
        </li>
      )
    })}</ul> */}

    </>
  )
}

export default App
