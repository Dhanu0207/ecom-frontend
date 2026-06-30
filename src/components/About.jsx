import { AboutImage } from "../utils/constants";
import ProductCard from "./shared/ProductCard";

const products = [
  {
    "image": "https://embarkx.com/sample/placeholder.png",
    "productName": "iPhone 13 Pro Max",
    "description": "The iPhone 13 Pro Max offers exceptional performance with its A15 Bionic chip, stunning Super Retina XDR display, and advanced camera features for breathtaking photos.",
    "specialPrice": 720,
    "price": 780
  },
  {
    "image": "https://embarkx.com/sample/placeholder.png",
    "productName": "Samsung Galaxy S21",
    "description": "Experience the brilliance of the Samsung Galaxy S21 with its vibrant AMOLED display, powerful camera, and sleek design that fits perfectly in your hand.",
    "specialPrice": 699,
    "price": 799
  },
  {
    "image": "https://embarkx.com/sample/placeholder.png",
    "productName": "Google Pixel 6",
    "description": "The Google Pixel 6 boasts cutting-edge AI features, exceptional photo quality, and a stunning display, making it a perfect choice for Android enthusiasts.",
    "price": 599,
    "specialPrice": 400
  }
]
const About = () => {
   return (
  <div
    className="min-h-screen bg-cover bg-center bg-fixed"
    style={{
      backgroundImage: `url(${AboutImage})`,
    }}
  >
    <div className="min-h-screen bg-gradient-to-b from-black/70 via-black/60 to-black/80">
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* Heading */}
        <h1
          className="
            text-5xl md:text-6xl
            font-black
            text-center
            tracking-[0.15em]
            bg-gradient-to-r
            from-yellow-300
            via-white
            to-yellow-300
            bg-clip-text
            text-transparent
            mb-12
          "
        >
          ABOUT US
        </h1>

        {/* About Section */}
        <div
          className="
            flex flex-col lg:flex-row
            justify-between
            items-center
            gap-10
            mb-16
            bg-white/[0.08]
            backdrop-blur-2xl
            border border-white/20
            rounded-3xl
            p-8
            shadow-[0_8px_32px_rgba(0,0,0,0.45)]
          "
        >
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold text-white mb-4">
              Welcome to D-SHOP
            </h2>

            <p className="text-white/80 leading-7 mb-4">
              D-SHOP is your trusted destination for premium-quality
              products across multiple categories including electronics,
              fashion, furniture, books, and more.
            </p>

            <p className="text-white/80 leading-7 mb-4">
              We carefully select products from trusted brands to ensure
              quality and reliability. Whether you're upgrading your
              home, looking for the latest gadgets, or shopping for
              everyday essentials, D-SHOP has something for everyone.
            </p>

            <p className="text-white/80 leading-7">
              Our mission is to make online shopping simple, secure,
              and enjoyable. Thank you for choosing D-SHOP as your
              shopping partner.
            </p>
          </div>

          <div className="lg:w-1/2 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200"
              alt="About D-SHOP"
              className="
                rounded-3xl
                shadow-2xl
                border border-white/20
                w-full
                max-w-[600px]
              "
            />
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div
            className="
              bg-white/[0.08]
              backdrop-blur-xl
              border border-white/20
              rounded-3xl
              p-6
              text-center
            "
          >
            <h3 className="text-xl font-semibold text-white mb-2">
              Quality Products
            </h3>

            <p className="text-white/80">
              Carefully selected products from trusted brands.
            </p>
          </div>

          <div
            className="
              bg-white/[0.08]
              backdrop-blur-xl
              border border-white/20
              rounded-3xl
              p-6
              text-center
            "
          >
            <h3 className="text-xl font-semibold text-white mb-2">
              Fast Delivery
            </h3>

            <p className="text-white/80">
              Quick and reliable shipping to your doorstep.
            </p>
          </div>

          <div
            className="
              bg-white/[0.08]
              backdrop-blur-xl
              border border-white/20
              rounded-3xl
              p-6
              text-center
            "
          >
            <h3 className="text-xl font-semibold text-white mb-2">
              Customer Support
            </h3>

            <p className="text-white/80">
              Dedicated support team ready to help you anytime.
            </p>
          </div>
        </div>

        {/* Products Section */}
        <div className="space-y-8">
          <h1
            className="
              text-5xl
              font-black
              text-center
              tracking-[0.15em]
              bg-gradient-to-r
              from-yellow-300
              via-white
              to-yellow-300
              bg-clip-text
              text-transparent
            "
          >
            OUR PRODUCTS
          </h1>

          <div
            className="
              bg-white/[0.08]
              backdrop-blur-2xl
              border border-white/20
              rounded-3xl
              p-8
            "
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <ProductCard
                  key={index}
                  images={product.image}
                  productName={product.productName}
                  specialPrice={product.specialPrice}
                  description={product.description}
                  price={product.price}
                  About
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
); 
};

export default About;
// return (
//        <div
//   className="min-h-screen bg-cover bg-center bg-fixed"
//   style={{
//     backgroundImage: `url(${luxuryimage})`,
//   }}
// >
//   <div className="min-h-screen bg-gradient-to-b from-black/70 via-black/60 to-black/80">
//     <div className="max-w-7xl mx-auto px-4 py-12">
//             <h1 className="text-slate-800 text-4xl font-bold text-center mb-12">
//                 About Us
//             </h1>

//             <div className="flex flex-col lg:flex-row justify-between items-center gap-10 mb-12">
//                 {/* Text Section */}
//                 <div className="lg:w-1/2">
//                     <h2 className="text-2xl font-semibold text-slate-800 mb-4">
//                         Welcome to D-SHOP
//                     </h2>

//                     <p className="text-slate-600 leading-7 mb-4">
//                         D-SHOP is your trusted destination for premium-quality
//                         products across multiple categories including electronics,
//                         fashion, furniture, books, and more. Our goal is to
//                         provide customers with a seamless shopping experience,
//                         competitive prices, and exceptional customer service.
//                     </p>

//                     <p className="text-slate-600 leading-7 mb-4">
//                         We carefully select products from trusted brands to ensure
//                         quality and reliability. Whether you're upgrading your
//                         home, looking for the latest gadgets, or shopping for
//                         everyday essentials, D-SHOP has something for everyone.
//                     </p>

//                     <p className="text-slate-600 leading-7">
//                         Our mission is to make online shopping simple, secure,
//                         and enjoyable. Thank you for choosing D-SHOP as your
//                         shopping partner.
//                     </p>
//                 </div>

//                 {/* Image Section */}
//                 <div className="lg:w-1/2 flex justify-center">
//                     <img
//                         src="https://embarkx.com/sample/placeholder.png"
//                         alt="About D-SHOP"
//                         className="rounded-lg shadow-lg w-full max-w-[600px]"
//                     />
//                 </div>
//             </div>

//             {/* Features Section */}
//             <div className="grid md:grid-cols-3 gap-6">
//                 <div className="bg-white p-6 rounded-lg shadow-md text-center">
//                     <h3 className="text-xl font-semibold text-slate-800 mb-2">
//                         Quality Products
//                     </h3>
//                     <p className="text-slate-600">
//                         Carefully selected products from trusted brands.
//                     </p>
//                 </div>

//                 <div className="bg-white p-6 rounded-lg shadow-md text-center">
//                     <h3 className="text-xl font-semibold text-slate-800 mb-2">
//                         Fast Delivery
//                     </h3>
//                     <p className="text-slate-600">
//                         Quick and reliable shipping to your doorstep.
//                     </p>
//                 </div>

//                 <div className="bg-white p-6 rounded-lg shadow-md text-center">
//                     <h3 className="text-xl font-semibold text-slate-800 mb-2">
//                         Customer Support
//                     </h3>
//                     <p className="text-slate-600">
//                         Dedicated support team ready to help you anytime.
//                     </p>
                    
//                 </div>
              
//             </div>
//               <div className="py-7 space-y-8 ">
//                     <h1 className="text-slate-800 text-4xl font-bold text-center mb-12 ">
//                          Our Products
//                     </h1>
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                         {products.map((product , index) => (
//                             <ProductCard 
//                             key={index}
//                             image={product.image}
//                             productName={product.productName}
//                             specialPrice={product.specialPrice}
//                             description={product.description}
//                             price={product.price}
//                             About
//                             />   
//                         ))} 
//                     </div>
//                 </div>
        
//         </div>
//     );