import "./Header.css";
import "./responsive.css";

function Header({ photo, title, caption, count }) {
  return (
    <div className="product">
      <div className="aks">
        <img src={photo}></img>
      </div>
      <h2 className="title_product">{title}</h2>
      <p className="pruduct_caption">{caption}</p>
      <a href="#" className="btn place__link">
        Read and more
      </a>
    </div>
  );
}

export default Header;
