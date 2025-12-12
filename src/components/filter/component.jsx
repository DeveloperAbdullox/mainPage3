import "./component.css"

import img1 from "../../assets/chevron-forward-outline 1.svg"


export default function Card() {
    return (
        <div className="filter">
            <div className="filter-item1">
                <p id="filter">Filter</p>
                <p id="tozalash">Tozalash</p>
            </div>
            <p id="P1">MAMLAKATNI TANLANG:</p>
            <div className="filter-item2">
                <p id="barchasi">Barchasi</p>
                <img id="img8" src={img1} alt="img" />
            </div>
            <p id="P2">TOIFA:</p>
            <div className="filter-item3">
                <p id="barchasi">Barchasi</p>
                <img id="img8" src={img1} alt="img" />
            </div>
        </div>
    )
}