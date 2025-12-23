import { useEffect, useState } from 'react'
import { Heart } from "lucide-react";
import './index.css'

const Products = () => {
    const [products, setProducts] = useState([]) // original data
    const [displayedProducts , setDisplayedProducts] = useState([]) // displayed Products 
    const [sortType, setSortType] = useState("recommended"); // >>
    const [showFilters , setshowFilters] = useState(true) // show/hide filters tab
 
    const [likedProducts, setLikedProducts] = useState([]); // liked Products

    const [filtByMen, setFiltByMen] = useState(false) // men 
    const [filtByWomen, setFiltByWomen] = useState(false) // women 

    useEffect(() => {
    fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {setProducts(data), setDisplayedProducts(data)});

    }, []);

// SORTING >>
const handleSelectSort = (e) => {
  setSortType(e.target.value);
};

const onHideFilters = () => {
 setshowFilters(prev => !prev)
}

// >>>>> CATEGORY >>>>>>>>>>>>>>>>>>>>>>
const onfiltByMEN = () => {
setFiltByMen(prev => !prev)
}

const onfiltByWOMEN = () => {
setFiltByWomen(prev => !prev)
}

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
useEffect(() => {
  let result = [...products];

  //  CATEGORY FILTER
  if (filtByMen || filtByWomen) {
    result = result.filter(item => {
      if (filtByMen && item.category.startsWith("men")) return true;
      if (filtByWomen && item.category.startsWith("women")) return true;
      return false;
    });
  }

  // SORTING
  switch (sortType) {
    case "popular":
      result.sort((a, b) => b.rating.count - a.rating.count);
      break;

    case "low-high":
      result.sort((a, b) => a.price - b.price);
      break;

    case "high-low":
      result.sort((a, b) => b.price - a.price);
      break;

    default:
      // recommended → keep original order
      break;
  }

  setDisplayedProducts(result);
}, [products, filtByMen, filtByWomen, sortType]);
// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const toggleLike = (id) => {
  setLikedProducts(prev => {
    if (prev.includes(id)) {
      // unlike
      return prev.filter(itemId => itemId !== id);
    } else {
      // like
      return [...prev, id];
    }
  });
};


const isHideFilters = showFilters ?  "< HIDE FILTER" : "> SHOW FILTER"
const ItemsCount = displayedProducts.length

    return (
        <div className='products-main-container'>
            <div className='product-content-container'>
                <hr className='h-line'/>
                <section className='soting-section-container'>
                    <div className='filter-items-count-container'>
                    <h2 className='reco-pro-items'>{ItemsCount} ITEMS</h2>
                    <button onClick={onHideFilters} className='hide-filter-btn'>{isHideFilters}</button>
                    </div>
                    <select onChange={handleSelectSort} className='select-sort-by'>
                        <option value="recommended">RECOMMENDED</option>
                        <option value='popular'>POPULER</option>
                        <option value='high-low'>PRICE: HIGH-TO-LOW</option>
                        <option value='low-high'>PRICE: LOW-TO-HIGH</option>
                    </select>
                </section>
                <hr className='h-line'/>
                {/* Products Container */}
                <div className='products-container'>
                {/* Filters Section */}
                 {showFilters && <section className='filter-section'>
                        <div className='customable-filter-container'>
                            <input type='checkbox' className='checkbox-coustm'/>
                            <h2 className='filter-custom-text'>CUSTOMIZBLE</h2>
                        </div>
                        <hr className='h-line'/>
                        {/* MEN */}
                        <div className='gen-filter-container'>
                            <input type='checkbox' className='checkbox-gen' onChange={onfiltByMEN}/>
                            <h2 className='filter-gen-text'>MEN</h2>
                        </div>
                        {/* WOMEN */}
                         <div className='gen-filter-container'>
                            <input type='checkbox' className='checkbox-gen' onChange={onfiltByWOMEN}/>
                            <h2 className='filter-gen-text'>WOMEN</h2>
                        </div>
                    </section>}
                {/* Product Card */}
                <ul className='product-list-container'>
                    {displayedProducts.map(eachPro => {
                    const isLiked = likedProducts.includes(eachPro.id);
                    return (
                    <li key={eachPro.id} className='product-card'>
                        <img src={eachPro.image} alt="product image" className='product-image'/>
                        <h2 className='product-title'>{eachPro.title}</h2>
                        <p className='product-description'>{eachPro.description}</p>
                        <div className='like-sign-card-section'>
                            <p className='like-text'><a className='sign-link'>sign in</a> or create an account to see pricing</p>
                                  <button
                                    className="like-product-btn"
                                    onClick={() => toggleLike(eachPro.id)}
                                  >
                                    <Heart
                                      size={24}
                                      color={isLiked ? "red" : "black"}
                                      fill={isLiked ? "red" : "transparent"}
                                    />
                                  </button>
                        </div>
                        </li>)})}
                </ul>
                </div>
            </div>
  
        </div>
    )
}

export default Products