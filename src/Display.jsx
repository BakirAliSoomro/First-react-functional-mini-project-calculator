
import style from "./Display.module.css"

const Display = ({displayvalue}) => {
  return <div className={style.cont}>
    <input type="text"  readOnly value={displayvalue} className={style.disp} />
  </div>
}

export default Display;