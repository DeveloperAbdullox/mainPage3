import "./component.css"

import img1 from "../../assets/down.svg"
import kubuk1 from "../../assets/Victory.svg"
import kubuk2 from "../../assets/Victory2.svg"
import kubuk3 from "../../assets/Victory 3.svg"
import bayroq2 from "../../assets/Component 2.svg"
import bayroq1 from "../../assets/Component 3.svg"
import bayroq3 from "../../assets/Component 4.svg"
import bayroq4 from "../../assets/Component 5.svg"
import bayroq5 from "../../assets/Component 6.svg"
import bayroq6 from "../../assets/Component 7.svg"
import bayroq7 from "../../assets/Component 8.svg"
import bayroq8 from "../../assets/Component 9.svg"
import rapid from "../../assets/icons8-running-rabbit.15 1.svg"
import Blitz from "../../assets/Frame.svg"
import bullet from "../../assets/Frame 2.svg"

import images1 from "../../assets/chevron-forward-outline 1.svg"
import images2 from "../../assets/Button Left.svg"
import images3 from "../../assets/Button Right.svg"

export default function Card () {
    return (
        <div className="description">
            <div className="description-item-header">
                <p id="description-header1">No</p>
                <p id="description-header2">O'YINCHILAR VA NATIJA</p>
                <p id="description-header3">REYTING</p>
                <p id="description-header4">NATIJA</p>
                <p id="description-header5">O'YIN TURI</p>
                <img src={img1} alt="img" />
                <p id="description-header6">YURISHLAR</p>
                <img src={img1} alt="img" />
                <p id="description-header7">O'YIN SANASI</p>
                <img src={img1} alt="img" />
            </div>
            <div className="description-item1">
                <div className="description-item2">
                    <p id="item1">1.</p>
                    <img style={{marginTop: "5px"}} src={kubuk1} alt="img" />
                    <p id="item2">Jasurbek Pulatov</p>
                    <img src={bayroq1} alt="img" />
                    <p id="item3">(2 896)</p>
                    <p id="item4">2</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={rapid} alt="img" />
                        <span style={{color: "red"}}>Rapid</span>
                        <p id="item5">56</p>
                        <p id="item6">23 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item7" src={kubuk2} alt="img" />
                    <p id="item2">Nikaru Hakamura</p>
                    <img src={bayroq2} alt="img" />
                    <p id="item8">(2 291)</p>
                    <p id="item4">0</p>
                </div>
            </div>
            <div className="description-item3">
                <div className="description-item2">
                    <p id="item1">2.</p>
                    <img style={{marginTop: "5px"}} src={kubuk1} alt="img" />
                    <p id="item2">Abdusattorov Nodirbek</p>
                    <img src={bayroq1} alt="img" />
                    <p id="item9">(3 581)</p>
                    <p id="item4">2</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={Blitz} alt="img" />
                        <span style={{color: "rgba(224, 181, 49, 1)"}}>Blitz</span>
                        <p id="item5">15</p>
                        <p id="item6">22 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item7" src={kubuk2} alt="img" />
                    <p id="item2">Magnus Karlsen</p>
                    <img src={bayroq3} alt="img" />
                    <p id="item10">(3 405)</p>
                    <p id="item4">0</p>
                </div>
            </div>
            <div className="description-item1">
                <div className="description-item2">
                    <p id="item1">3.</p>
                    <img id="item11" src={kubuk2} alt="img" />
                    <p id="item12">Aronian Levon</p>
                    <img src={bayroq4} alt="img" />
                    <p id="item13">(3 581)</p>
                    <p id="item4">1</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={bullet} alt="img" />
                        <span style={{color: "rgba(130, 204, 39, 1)"}}>Bullet</span>
                        <p id="item5">25</p>
                        <p id="item6">21 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item14" src={kubuk1} alt="img" />
                    <p id="item2">Sindarov Javokhir</p>
                    <img src={bayroq1} alt="img" />
                    <p id="item15">(3 405)</p>
                    <p id="item4">2</p>
                </div>
            </div>
            <div className="description-item3">
                <div className="description-item2">
                    <p id="item1">4.</p>
                    <img id="item16" src={kubuk3} alt="img" />
                    <p>Yakubboyev Nodirbek</p>
                    <img src={bayroq1} alt="img" />
                    <p id="item17">(4 256)</p>
                    <p id="item4">1</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={bullet} alt="img" />
                        <span style={{color: "rgba(130, 204, 39, 1)"}}>Bullet</span>
                        <p id="item5">15</p>
                        <p id="item6">20 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item18" src={kubuk3} alt="img" />
                    <p id="item2">Rapport Richard</p>
                    <img src={bayroq5} alt="img" />
                    <p id="item19">(3 405)</p>
                    <p id="item4">2</p>
                </div>
            </div>
            <div className="description-item1">
                <div className="description-item2">
                    <p id="item1">5.</p>
                    <img id="item20" src={kubuk2} alt="img" />
                    <p>Jasurbek Pulatov</p>
                    <img id="item21" src={bayroq1} alt="img" />
                    <p id="item17">(4 256)</p>
                    <p id="item4">2</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={rapid} alt="img" />
                        <span style={{color: "rgba(220, 45, 45, 1)"}}>Rapid</span>
                        <p id="item5">56</p>
                        <p id="item6">19 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item22" src={kubuk1} alt="img" />
                    <p id="item2">Nikaru Hakamura</p>
                    <img src={bayroq2} alt="img" />
                    <p id="item23">(1 250)</p>
                    <p id="item4">0</p>
                </div>
            </div>
            <div className="description-item3">
                <div className="description-item2">
                    <p id="item1">6.</p>
                    <img id="item24" src={kubuk3} alt="img" />
                    <p>Vanderreyx Shrilanka</p>
                    <img id="item21" src={bayroq6} alt="img" />
                    <p id="item25">(4 256)</p>
                    <p id="item4">1</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={Blitz} alt="img" />
                        <span style={{color: "rgba(224, 181, 49, 1)"}}>Blitz</span>
                        <p id="item5">15</p>
                        <p id="item6">18 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item26" src={kubuk3} alt="img" />
                    <p id="item2">Hakuna Matata</p>
                    <img src={bayroq7} alt="img" />
                    <p id="item27">(1 250)</p>
                    <p id="item4">1</p>
                </div>
            </div>
            <div className="description-item3">
                <div className="description-item2">
                    <p id="item1">7.</p>
                    <img id="item28" src={kubuk2} alt="img" />
                    <p>Manor Subkrekor</p>
                    <img id="item21" src={bayroq6} alt="img" />
                    <p id="item29">(919)</p>
                    <p id="item4">1</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={Blitz} alt="img" />
                        <span style={{color: "rgba(224, 181, 49, 1)"}}>Blitz</span>
                        <p id="item5">42</p>
                        <p id="item6">17 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item26" src={kubuk1} alt="img" />
                    <p id="item2">Matatabi Farizaku</p>
                    <img src={bayroq8} alt="img" />
                    <p id="item30">(1 358)</p>
                    <p id="item4">1</p>
                </div>
            </div>
            <div className="description-item3">
                <div className="description-item2">
                    <p id="item1">8.</p>
                    <img id="item31" src={kubuk1} alt="img" />
                    <p id="item32">Abdusattorov Nodirbek</p>
                    <img src={bayroq1} alt="img" />
                    <p id="item33">(3 581)</p>
                    <p id="item4">2</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={Blitz} alt="img" />
                        <span style={{color: "rgba(224, 181, 49, 1)"}}>Blitz</span>
                        <p id="item5">15</p>
                        <p id="item6">22 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item34" src={kubuk2} alt="img" />
                    <p id="item2">Magnus Karlsen</p>
                    <img src={bayroq3} alt="img" />
                    <p id="item35">(3 405)</p>
                    <p id="item4">0</p>
                </div>
            </div>
            <div className="description-item3">
                <div className="description-item2">
                    <p id="item1">9.</p>
                    <img id="item28" src={kubuk2} alt="img" />
                    <p>Manor Subkrekor</p>
                    <img id="item21" src={bayroq6} alt="img" />
                    <p id="item29">(919)</p>
                    <p id="item4">1</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={Blitz} alt="img" />
                        <span style={{color: "rgba(224, 181, 49, 1)"}}>Blitz</span>
                        <p id="item5">42</p>
                        <p id="item6">17 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item26" src={kubuk1} alt="img" />
                    <p id="item2">Matatabi Farizaku</p>
                    <img src={bayroq8} alt="img" />
                    <p id="item30">(1 358)</p>
                    <p id="item4">1</p>
                </div>
            </div>
            <div className="description-item3">
                <div className="description-item2">
                    <p id="item1">10.</p>
                    <img id="item36" src={kubuk2} alt="img" />
                    <p>Manor Subkrekor</p>
                    <img id="item21" src={bayroq6} alt="img" />
                    <p id="item29">(919)</p>
                    <p id="item4">1</p>
                    <div style={{display: "flex", alignItems: "center", marginTop: "30px", gap: "3px", fontSize: "16px", marginLeft: "85px"}}>
                        <img src={Blitz} alt="img" />
                        <span style={{color: "rgba(224, 181, 49, 1)"}}>Blitz</span>
                        <p id="item5">42</p>
                        <p id="item6">17 Yanvar, 2022</p>
                    </div>
                </div>
                <div className="description-item2">
                    <img id="item26" src={kubuk1} alt="img" />
                    <p id="item2">Matatabi Farizaku</p>
                    <img src={bayroq8} alt="img" />
                    <p id="item30">(1 358)</p>
                    <p id="item4">1</p>
                </div>
            </div>
            <div className="description-item4">
                <p id="Показать">Показать</p>
                <div className="pokazat">
                    <p>10</p>
                    <img src={images1} alt="img" />
                </div>
                <img src={images2} alt="img" />
                <p id="odin">1</p>
                <p style={{color: "rgba(247, 249, 250, 0.4)"}}>2</p>
                <p style={{color: "rgba(247, 250, 248, 0.4)"}}>...</p>
                <p style={{color: "rgba(247, 250, 248, 0.4)"}}>34</p>
                <p style={{color: "rgba(247, 249, 250, 0.4)"}}>35</p>
                <img src={images3} alt="img"/>
            </div>
        </div>
    )
}