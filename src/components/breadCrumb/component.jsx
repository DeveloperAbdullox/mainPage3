import "./component.css"

import img1 from "../../assets/home 1 (1).svg"
import img2 from "../../assets/Frame 427318565 (1).svg"

export default function Card() {
    return(
        <div className="breadCrumb">
            <img src={img1} alt="img" />
            <p id="id2">Asosiy</p>
            <img id="id1" src={img2} alt="img" />
            <p>Yakunlangan o'yinlar</p>
        </div>
    )
}