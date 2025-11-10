import React, { useEffect } from "react";
import { Carousel, Card, Tag, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { fetchProducts } from "../store/slice/productSlice";
import { useSelector, useDispatch } from "react-redux";

export default function NewArrivals() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.product);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="px-4 md:px-10 lg:px-20 py-10 bg-white">
      {/* Heading */}
      <div className="flex items-center gap-4 mb-6">
        <hr className="flex-grow border-gray-400 border-t-2" />
        <h2 className="text-2xl font-bold text-black whitespace-nowrap">
          New Arrivals
        </h2>
        <hr className="flex-grow border-gray-400 border-t-2" />
      </div>

      {/* Carousel */}
      <Carousel
        autoplay
        dots={false}
        infinite
        slidesToShow={3}
        slidesToScroll={1}
        responsive={[
          { breakpoint: 1024, settings: { slidesToShow: 2 } },
          { breakpoint: 640, settings: { slidesToShow: 1 } },
        ]}
      >
        {products?.data
          ?.filter((item) => item.is_deleted === 0)
          .map((item, idx) => {
            // ✅ Calculate discount
            const discountAmount =
              item.discount && item.discount > 0
                ? (item.price * item.discount) / 100
                : 0;
            const discountedPrice = item.price - discountAmount;

            return (
              <div
                key={idx}
                className="px-2 cursor-pointer"
                onClick={() =>
                  navigate(`/collections/${item.category}/${item.id}`)
                }
              >
                <Card
                  hoverable
                  className="relative rounded-lg overflow-hidden shadow-md"
                  cover={
                    <div className="relative">
                      <img
                        src={`${backendUrl}/uploads/${item.images[0]}`}
                        alt={item.product_name}
                        className="h-[400px] w-full object-contain"
                      />

                      {/* Badge */}
                      {item.trend && (
                        <div className="absolute top-3 left-3">
                          <Tag color="black" className="uppercase text-xs">
                            {item.trend}
                          </Tag>
                        </div>
                      )}

                      {/* View Overlay */}
                      <div className="absolute bottom-0 w-full bg-gray-900 bg-opacity-40 text-white text-center py-2">
                        <Button type="link" className="text-white text-sm">
                          View
                        </Button>
                      </div>
                    </div>
                  }
                  style={{ padding: "16px" }}
                >
                  {/* Product Info */}
                  <p className="text-[#14317f] text-sm font-medium truncate">
                    {item.product_name}
                  </p>
                  <p className="text-gray-500 text-md font-bold">
                    {item.category}
                  </p>

                  {/* ✅ Price Section */}
                  <div className="flex justify-between items-center mt-3">
                    <div>
                      <p className="text-black font-semibold text-lg">
                        ₹{discountedPrice.toFixed(2)}{" "}
                        {item.discount > 0 && (
                          <span className="text-gray-400 line-through text-sm ml-2">
                            ₹{item.price.toFixed(2)}
                          </span>
                        )}
                      </p>

                      {item.discount > 0 && (
                        <p className="text-green-600 text-xs font-medium mt-1">
                          You save ₹{discountAmount.toFixed(2)} (
                          {item.discount}% OFF)
                        </p>
                      )}
                    </div>

                    {item.discount > 0 && (
                      <Tag
                        color="#14317f"
                        className="text-xs font-semibold rounded-md px-2 py-0.5"
                      >
                        {item.discount}% OFF
                      </Tag>
                    )}
                  </div>
                </Card>
              </div>
            );
          })}
      </Carousel>
    </div>
  );
}
