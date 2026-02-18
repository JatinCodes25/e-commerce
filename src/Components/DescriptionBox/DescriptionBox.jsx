import React  from "react";
import './DescriptionBox.css'

const DescriptionBox = ()=>{
    return(
        <div className="descriptionbox">
            <div className="descriptionbox-navigator">
                <div className="descriptionbox-nav-box">Description</div>
                <div className="descriptionbox-nav-box fade">Reviews (122)</div>
            </div>
            <div className="descriptionbox-description">
                <p>An e-commerce website is a website where people can buy and sell products or services online. It shows items with prices, lets customers add them to a cart, pay using digital payment methods, and get the products delivered to their address. Examples include online shopping sites for clothes, electronics, food, and more.</p>
            
            </div>
        </div>
    )	
}

export default DescriptionBox
