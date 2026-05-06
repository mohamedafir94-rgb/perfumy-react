import images from '../images/one.jpg'
import mimages from '../images/two.jpg'
import nimages from '../images/three.jpg'


var Product = () => {
  return (
    <div>
      <div class="products">
        <div class="box">
          <img src={images}></img>
          <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
        </div>

        <div class="box">
          <img src={nimages} alt="villain"></img>
          <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
        </div>
        <div class="box">
          <img src={mimages} alt="Designs Club"></img>
          <p>
            Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium
            Long Lasting Perfume
          </p>
        </div>
      </div>
    </div>
  );
};

export default Product