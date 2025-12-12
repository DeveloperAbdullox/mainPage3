import "./component.css"

import img1 from "../../assets/Frame 427318621 (1).svg"
import img2 from "../../assets/chevron-forward-outline 1.svg"
import img3 from "../../assets/search-outline 2 (2).svg"
import img4 from "../../assets/Component 1 (1).svg"
import img5 from "../../assets/notifications-outline 1 (2).svg"
import img6 from "../../assets/log-in.svg"

export default function Card() {
    return(
        <div className="header">
            <div className="header-item1">
                <img src={img1} alt="img" />
                <p>O'zbekcha</p>
                <img id="id1" src={img2} alt="img" />
            </div>
            <div className="header-item2">
                <button>Asosiy</button>
                <button>Yangiliklar</button>
                <button>Kurslar</button>
                <button>Kutubxona</button>
                <button>Bog'lanish</button>
            </div>
            <div className="header-item3">
                <img src={img3} alt="img" />
                <img src={img4} alt="img" />
                <img src={img5} alt="img" />
                <div className="header-item4">
                    <button>Kirish</button>
                    <img src={img6} alt="img" />
                </div>
            </div>
        </div>
    )
}