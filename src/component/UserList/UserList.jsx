import css from "./UserList.module.css"

function UserList({students}) {
    return(
        <ul className={css.list} >{students.map(({id,name,age,course,group,averageGrade,isActive})=>{
      return(
        <li className={css.item} key={id}>
          <h2>Name:{name}</h2>
          <p>Age:{age}</p>
          <p>Course:{course}</p>
          <p>Group:{group}</p>
          <p>Average Grade:{averageGrade}</p>
          <p>Status:{isActive?"Online":"Offline"}</p>
          
        </li>
      )
    })}</ul> 
    )
}
export default UserList