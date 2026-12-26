import s from './Container.module.css'


function Container({children, classContainer = ''}) {

    let boolClass = false

    if(classContainer !== '') {
        boolClass = true
    }

    
    return (

    <div className={!boolClass? s.container: classContainer}>{children}</div>

    )
}

export default Container