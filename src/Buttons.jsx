import style from "./Buttons.module.css"


const Buttons = ({ onClickButton }) => {
  let buttonsname = [
    "C",
    "=",
    "+",
    "-",
    "1",
    "2",
    "3",
    "*",
    "4",
    "5",
    "6",
    "/",
    "7",
    "8",
    "9",
    "0",
  ];

  return (
    <div>
      {buttonsname.map((buttonnmame) => (
        <button
          onClick={() => {onClickButton(buttonnmame)}}key={buttonnmame} className={style.btn}>{buttonnmame}</button>
      ))}
    </div>
  );
};

export default Buttons;
