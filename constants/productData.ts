export type Product = {
  id: string;
  name: string;
  image: any;
  price: number;
  originalPrice?: number;
  description?: string;
};

export type SubCategory = Record<string, Product[]> | Product[];

export const productData: Record<string, Record<string, SubCategory>> = {
  Womens: {
    Clothing: {
      //sub-Sub-category1
      Jeans: [
        {
          id: "1",
          name: "Blue Jeans",
          image: require("../assets/images/womens/clothing/jeans/jeans1.jpg"),
          price: 1000,
          originalPrice: 2000,
          description: "Classic blue denim jeans, slim fit.",
        },
        {
          id: "2",
          name: "Blue Jeans",
          image: require("../assets/images/womens/clothing/jeans/jeans2.jpg"),
          price: 299,
          originalPrice: 399,
          description: "Stylish black jeans for casual wear.",
        },
        {
          id: "3",
          name: "Blue Jeans",
          image: require("../assets/images/womens/clothing/jeans/jeans3.jpg"),
          price: 499,
          originalPrice: 599,
          description: "Stylish black jeans for casual wear.",
        },
        {
          id: "4",
          name: "Jeans",
          image: require("../assets/images/womens/clothing/jeans/jeans4.jpg"),
          price: 499,
          originalPrice: 599,
          description: "Stylish jeans for casual wear.",
        },
      ],
      // Sub-sub-category2
      Shirts: [
        {
          id: "5",
          name: "Top",
          image: require("../assets/images/womens/clothing/shirts/shirts1.jpg"),
          price: 399,
          originalPrice: 4500,
          description:
            "Comfortable cotton sweater for winters use. Premium quality material. Comfortable for daily wear 1 year brand warranty. Long Lasting durability",
        },
        {
          id: "6",
          name: "Black Top",
          image: require("../assets/images/womens/clothing/shirts/shirts2.jpg"),
          price: 499,
          originalPrice: 500,
          description: "Comfortable top for casual wears.",
        },
        {
          id: "7",
          name: "Casual Top",
          image: require("../assets/images/womens/clothing/shirts/shirts3.jpg"),
          price: 599,
          originalPrice: 600,
          description: "Comfortable top for casual wears.",
        },
        {
          id: "8",
          name: "Shirts",
          image: require("../assets/images/womens/clothing/shirts/shirts4.jpg"),
          price: 299,
          originalPrice: 500,
          description: "Comfortable shirts for everyday use.",
        },
        {
          id: "9",
          name: "White Top",
          image: require("../assets/images/womens/clothing/shirts/shirts5.jpg"),
          price: 499,
          originalPrice: 560,
          description: "Comfortable white top for casual wears.",
        },
        {
          id: "10",
          name: "White Sweater",
          image: require("../assets/images/womens/clothing/shirts/shirts6.jpg"),
          price: 599,
          originalPrice: 600,
          description:
            "Comfortable cotton sweater for winters use. Premium quality material. Comfortable for daily wear 1 year brand warranty. Long Lasting durability",
        },
        {
          id: "11",
          name: "Top",
          image: require("../assets/images/womens/clothing/shirts/shirts7.jpg"),
          price: 599,
          originalPrice: 700,
          description: "Comfortable top for casual wears.",
        },
        {
          id: "12",
          name: "Brown Jacket",
          image: require("../assets/images/womens/clothing/shirts/shirts8.jpg"),
          price: 399,
          originalPrice: 400,
          description: "Comfortable brown jacket for casual wears.",
        },
      ],

      // Sub-sub-category3
      Dresses: [
        {
          id: "13",
          name: "Black Dress",
          image: require("../assets/images/womens/clothing/dresses/dresses1.jpg"),
          price: 899,
          originalPrice: 9000,
          description: "Comfortable black dress for casual wears",
        },
        {
          id: "14",
          name: "White Dress",
          image: require("../assets/images/womens/clothing/dresses/dresses2.jpg"),
          price: 2599,
          originalPrice: 4000,
          description: "White dress for special events.",
        },
        {
          id: "15",
          name: "Pink Dress",
          image: require("../assets/images/womens/clothing/dresses/dresses3.jpg"),
          price: 1999,
          originalPrice: 4000,
          description: "Pink dress for party wears.",
        },
        {
          id: "16",
          name: "Dress",
          image: require("../assets/images/womens/clothing/dresses/dresses4.jpg"),
          price: 2999,
          originalPrice: 3000,
          description: "White dress for special events.",
        },
        {
          id: "17",
          name: "Red Dress",
          image: require("../assets/images/womens/clothing/dresses/dresses5.jpg"),
          price: 2599,
          originalPrice: 4000,
          description: "Red dress for special events.",
        },
        {
          id: "18",
          name: "Dress",
          image: require("../assets/images/womens/clothing/dresses/dresses6.jpg"),
          price: 2999,
          originalPrice: 4000,
          description: "Dress for special events.",
        },
      ],
    },

    // Sub-category2
    Bags: {
      // Sub-sub-category1
      "Shoulder Bags": [
        {
          id: "19",
          name: "Black Bag",
          image: require("../assets/images/womens/bags/shoulderBags/shoulderbags1.jpg"),
          price: 5599,
          originalPrice: 7000,
          description: "Black bag for classic look.",
        },
        {
          id: "20",
          name: "Pink Bag",
          image: require("../assets/images/womens/bags/shoulderBags/shoulderbags2.jpg"),
          price: 5499,
          originalPrice: 7000,
          description: "Pink bag for casual wears.",
        },
        {
          id: "21",
          name: "Long Strip Bag",
          image: require("../assets/images/womens/bags/shoulderBags/shoulderbags3.jpg"),
          price: 5599,
          originalPrice: 6000,
          description: "Long strip bag for casual wears.",
        },
        {
          id: "22",
          name: "Bags",
          image: require("../assets/images/womens/bags/shoulderBags/shoulderbags4.jpg"),
          price: 6599,
          originalPrice: 7000,
          description: "Bags for heavy things.",
        },
      ],
      // Sub-sub-category2
      Backpacks: [
        {
          id: "23",
          name: "Backpack",
          image: require("../assets/images/womens/bags/backpacks/backpacks1.jpg"),
          price: 2599,
          originalPrice: 3000,
          description: "Bag for casual wears.",
        },
        {
          id: "24",
          name: "Brown Backpack",
          image: require("../assets/images/womens/bags/backpacks/backpacks2.jpg"),
          price: 2009,
          description: "Brown Backpack for school girls.",
        },
        {
          id: "25",
          name: "School Backpacks",
          image: require("../assets/images/womens/bags/backpacks/backpacks3.jpg"),
          price: 2099,
          originalPrice: 3000,
          description: "Dark brown Backpack for shool girls.",
        },
      ],
      // Sub-sub-category3
      "Hand Bags": [
        {
          id: "26",
          name: "Trendy Bags",
          image: require("../assets/images/womens/bags/handBags/handbags1.jpg"),
          price: 5699,
          originalPrice: 3000,
          description: "Trendy bags for a stylish look.",
        },
        {
          id: "27",
          name: "Brown Long Strip Bag",
          image: require("../assets/images/womens/bags/handBags/handbags2.jpg"),
          price: 3999,
          originalPrice: 4000,
          description: "Brown long strip Bag for casual wears.",
        },
        {
          id: "28",
          name: "Trendy Bags",
          image: require("../assets/images/womens/bags/handBags/handbags3.jpg"),
          price: 4999,
          originalPrice: 5000,
          description: "Trendy Bag for a stylish look.",
        },
        {
          id: "29",
          name: "Trendy Bags",
          image: require("../assets/images/womens/bags/handBags/handbags4.jpg"),
          price: 3299,
          description: "Trendy Bag for a stylish look.",
        },
      ],
    },

    // Sub-category3
    Shoes: {
      // Sub-sub-category1
      Sneakers: [
        {
          id: "30",
          name: "Running Sneakers",
          image: require("../assets/images/womens/shoes/sneakers/sneakers1.jpg"),
          price: 6699,
          originalPrice: 8000,
          description: "Comfortable sneakers for running and sports.",
        },
        {
          id: "31",
          name: "White Sneakers",
          image: require("../assets/images/womens/shoes/sneakers/sneakers2.jpg"),
          price: 7699,
          originalPrice: 8000,
          description: "Comfortable sneakers for running and sports.",
        },
        {
          id: "32",
          name: "Running Sneakers",
          image: require("../assets/images/womens/shoes/sneakers/sneakers3.jpg"),
          price: 8699,
          originalPrice: 9000,
          description: "Comfortable sneakers for running and sports.",
        },
        {
          id: "33",
          name: "Running Sneakers",
          image: require("../assets/images/womens/shoes/sneakers/sneakers4.jpg"),
          price: 7699,
          originalPrice: 8000,
          description: "Comfortable sneakers for running and sports.",
        },
      ],
      // Sub-sub-category2
      Heels: [
        {
          id: "34",
          name: "Stylish Pink Heels",
          image: require("../assets/images/womens/shoes/heels/heels1.jpg"),
          price: 8599,
          originalPrice: 9000,
          description: "Elegant heels for parties and events.",
        },
        {
          id: "35",
          name: "Red Heels",
          image: require("../assets/images/womens/shoes/heels/heels2.jpg"),
          price: 8599,
          originalPrice: 9000,
          description: "Elegant red heels for parties and events.",
        },
        {
          id: "36",
          name: "Stylish Heels",
          image: require("../assets/images/womens/shoes/heels/heels3.jpg"),
          price: 4599,
          originalPrice: 5000,
          description: "Elegant heels for parties and events.",
        },
        {
          id: "37",
          name: "Stylish Heels",
          image: require("../assets/images/womens/shoes/heels/heels4.jpg"),
          price: 6599,
          originalPrice: 7000,
          description: "Elegant heels for parties and events.",
        },
      ],

      // Sub-sub-category3
      Sandals: [
        {
          id: "38",
          name: "Casual foot wears",
          image: require("../assets/images/womens/shoes/sandals/sandals1.jpg"),
          price: 7580,
          originalPrice: 9000,
          description: "Casual foot wears for elegant look.",
        },
        {
          id: "39",
          name: "White foot wears",
          image: require("../assets/images/womens/shoes/sandals/sandals2.jpg"),
          price: 7599,
          originalPrice: 9000,
          description: "Casual white foot wears for elegant look.",
        },
        {
          id: "40",
          name: "Casual foot wears",
          image: require("../assets/images/womens/shoes/sandals/sandals3.jpg"),
          price: 7599,
          originalPrice: 9000,
          description: "Casual pink foot wears for elegant look.",
        },
        {
          id: "41",
          name: "Casual foot wears",
          image: require("../assets/images/womens/shoes/sandals/sandals4.jpg"),
          price: 7589,
          originalPrice: 9000,
          description: "Casual foot wears for elegant look.",
        },
      ],
      // Sub-sub-category4
      Boots: [
        {
          id: "42",
          name: "Brown Boots",
          image: require("../assets/images/womens/shoes/boots/boots1.jpg"),
          price: 7895,
          originalPrice: 9000,
          description: "Brown Boots for casual wears.",
        },
        {
          id: "43",
          name: "Stylish Brown Boots",
          image: require("../assets/images/womens/shoes/boots/boots2.jpg"),
          price: 8995,
          originalPrice: 9000,
          description: "Stylish brown Boots for casual wears.",
        },
        {
          id: "44",
          name: "Dark Brown Long Boots",
          image: require("../assets/images/womens/shoes/boots/boots3.jpg"),
          price: 7995,
          originalPrice: 9000,
          description: "Dark brown long Boots for casual wears.",
        },
        {
          id: "45",
          name: "Boots",
          image: require("../assets/images/womens/shoes/boots/boots4.jpg"),
          price: 6895,
          originalPrice: 9000,
          description: "Brown Boots for casual wears.",
        },
      ],
    },

    // Sub-category4
    Accessories: {
      // Sub-sub-category1
      Jewelry: [
        {
          id: "46",
          name: "Elegant Necklace",
          image: require("../assets/images/womens/accessories/jewerly/jewerly1.jpg"),
          price: 6999,
          originalPrice: 9000,
          description: "Elegant Necklace for casual wears",
        },
        {
          id: "47",
          name: "Jewelry",
          image: require("../assets/images/womens/accessories/jewerly/jewerly2.jpg"),
          price: 6989,
          originalPrice: 9000,
          description: "Elegant Jewelry for special events.",
        },
        {
          id: "48",
          name: "Elegant Necklace",
          image: require("../assets/images/womens/accessories/jewerly/jewerly3.jpg"),
          price: 8099,
          originalPrice: 9000,
          description: "Elegant Necklace for special wears.",
        },
        {
          id: "49",
          name: "Elegant Earrings",
          image: require("../assets/images/womens/accessories/jewerly/jewerly4.jpg"),
          price: 6979,
          originalPrice: 9000,
          description: "Elegant earrings for casual wears.",
        },
        {
          id: "50",
          name: "Elegant Ring",
          image: require("../assets/images/womens/accessories/jewerly/jewerly5.jpg"),
          price: 5999,
          originalPrice: 9000,
          description: "Elegant Ring for special wears.",
        },
        {
          id: "51",
          name: "Stylish Earrings",
          image: require("../assets/images/womens/accessories/jewerly/jewerly6.jpg"),
          price: 6960,
          originalPrice: 9000,
          description: "Stylish Earrings for special wears.",
        },
      ],
      // Sub-sub-category2
      Watches: [
        {
          id: "52",
          name: "Stylish Watch",
          image: require("../assets/images/womens/accessories/watches/watches1.jpg"),
          price: 5999,
          originalPrice: 9000,
          description: "Stylish Watch for casual wears.",
        },
        {
          id: "53",
          name: "Watches",
          image: require("../assets/images/womens/accessories/watches/watches2.jpg"),
          price: 4899,
          originalPrice: 5000,
          description: "Watches for daily wears.",
        },
      ],
      // Sub-sub-category3
      Glasses: [
        {
          id: "54",
          name: "Sun Glasses",
          image: require("../assets/images/womens/accessories/glasses/glasses1.jpg"),
          price: 7559,
          originalPrice: 8000,
          description: "Stylish sun glasses.",
        },
        {
          id: "55",
          name: "Glasses",
          image: require("../assets/images/womens/accessories/glasses/glasses2.jpg"),
          price: 5659,
          originalPrice: 7000,
          description: "Glasses for working girls.",
        },
        {
          id: "56",
          name: "Round Glasses",
          image: require("../assets/images/womens/accessories/glasses/glasses3.jpg"),
          price: 7559,
          originalPrice: 8000,
          description: "Round Glasses for daily wears.",
        },
        {
          id: "57",
          name: "Round Glasses",
          image: require("../assets/images/womens/accessories/glasses/glasses4.jpg"),
          price: 6959,
          originalPrice: 9000,
          description: "Round pink Glasses for daily wears.",
        },
      ],
      // Sub-sub-category4
      "Caps & Hats": [
        {
          id: "58",
          name: "Stylish Pink Hat",
          image: require("../assets/images/womens/accessories/caps/caps1.jpg"),
          price: 759,
          originalPrice: 9000,
          description: "Stylish Pink Hat for special wears",
        },
        {
          id: "59",
          name: "White Cap",
          image: require("../assets/images/womens/accessories/caps/caps2.jpg"),
          price: 4599,
          originalPrice: 8000,
          description: "White cap for casual wears.",
        },
        {
          id: "60",
          name: "Black Hat",
          image: require("../assets/images/womens/accessories/caps/cap3.jpg"),
          price: 5599,
          originalPrice: 8800,
          description: "Stylish Black Hat for casual wears.",
        },
        {
          id: "61",
          name: "White Hat",
          image: require("../assets/images/womens/accessories/caps/cap4.jpg"),
          price: 7479,
          originalPrice: 8000,
          description: "White off Hat for elegit look.",
        },
      ],
    },
  },

  // Mens category
  Mens: {
    // Sub-category1
    "Men's Clothing": {
      // Sub-sub-category1
      Jeans: [
        {
          id: "62",
          name: "Blue Jeans",
          image: require("../assets/images/mens/clothing/jeans/jeans1.jpg"),
          price: 440,
          originalPrice: 640,
          description: "Classic blue denim jeans, slim fit.",
        },
        {
          id: "63",
          name: "Blue Jeans",
          image: require("../assets/images/mens/clothing/jeans/jeans2.jpg"),
          price: 495,
          originalPrice: 595,
          description: "Stylish blue jeans for casual wear.",
        },
      ],
      // Sub-sub-category2
      Shirts: [
        {
          id: "64",
          name: "Black Shirt",
          image: require("../assets/images/mens/clothing/shirts/shirts1.jpg"),
          price: 255,
          originalPrice: 395,
          description: "Comfortable black shirt for everyday use.",
        },
        {
          id: "65",
          name: "White Shirt",
          image: require("../assets/images/mens/clothing/shirts/shirts2.jpg"),
          price: 445,
          originalPrice: 595,
          description: "Comfortable white shirt for everyday use.",
        },
      ],
      // Sub-sub-category3
      Hoodies: [
        {
          id: "66",
          name: "Black Hoodie",
          image: require("../assets/images/mens/clothing/hoodies/hoodies1.jpg"),
          price: 255,
          originalPrice: 495,
          description: "Comfortable black hoodie for everyday use.",
        },
        {
          id: "67",
          name: "White Hoodie",
          image: require("../assets/images/mens/clothing/hoodies/hoodies2.jpg"),
          price: 355,
          originalPrice: 495,
          description: "Comfortable white hoodie for everyday use.",
        },
      ],
      // Sub-sub-category4
      Suits: [
        {
          id: "68",
          name: "Blue Suit",
          image: require("../assets/images/mens/clothing/suits/suits1.jpg"),
          price: 4499,
          originalPrice: 5495,
          description: "Classic blue suit for special events",
        },
        {
          id: "69",
          name: "Classic Suit",
          image: require("../assets/images/mens/clothing/suits/suits2.jpg"),
          price: 4499,
          originalPrice: 5595,
          description: "Classic suit for special events.",
        },
      ],
    },

    // Sub-category2
    "Men's Bags": {
      // Sub-sub-category1
      Backpacks: [
        {
          id: "70",
          name: "Black Backpack",
          image: require("../assets/images/mens/bags/backpacks/backbags1.jpg"),
          price: 5445,
          originalPrice: 6695,
          description: "Black Backpack for casual wears.",
        },
        {
          id: "71",
          name: "Brown Backpack",
          image: require("../assets/images/mens/bags/backpacks/backbags2.jpg"),
          price: 4445,
          originalPrice: 5945,
          description: "Brown Backpack for casual wears.",
        },
      ],
      // Sub-sub-category2
      "Shoulder Bags": [
        {
          id: "72",
          name: "Trendy Shoulder Bag",
          image: require("../assets/images/mens/bags/shoulderBags/shoulderbags1.jpg"),
          price: 290,
          originalPrice: 4695,
          description: "Trendy Shoulder Bag for a stylish look.",
        },
        {
          id: "73",
          name: "Black Shoulder Bag",
          image: require("../assets/images/mens/bags/shoulderBags/shoulderbags2.jpg"),
          price: 390,
          originalPrice: 595,
          description: "Trendy black shoulder bag for a stylish look.",
        },
      ],
      // Sub-sub-category3
      Wallets: [
        {
          id: "74",
          name: "Trendy Wallet",
          image: require("../assets/images/mens/bags/wallets/wallets1.jpg"),
          price: 420,
          originalPrice: 595,
          description: "Trendy Wallet for a stylish look.",
        },
        {
          id: "75",
          name: "Brown Wallet",
          image: require("../assets/images/mens/bags/wallets/wallets2.jpg"),
          price: 390,
          originalPrice: 495,
          description: "Trendy brown Wallet for a stylish look.",
        },
      ],
    },

    // Sub-category3
    "Men's Shoes": {
      // Sub-sub-category1
      Slippers: [
        {
          id: "76",
          name: "Brown Slippers",
          image: require("../assets/images/mens/shoes/slipers/slipers1.jpg"),
          price: 450,
          originalPrice: 595,
          description: "Comfortable brown Slippers for casual wears.",
        },
      ],
      // Sub-sub-category2
      "Casual Shoes": [
        {
          id: "77",
          name: "Black Slippers",
          image: require("../assets/images/mens/shoes/casualShoes/casualshoes1.jpg"),
          price: 495,
          originalPrice: 595,
          description: "Comfortable black Slippers for casual wears.",
        },
      ],
    },

    // Sub-category4
    "Men's Accessories": {
      // Sub-sub-category1
      Watches: [
        {
          id: "78",
          name: "Blue Watch",
          image: require("../assets/images/mens/accessories/watches/watches1.jpg"),
          price: 450,
          originalPrice: 555,
          description: "Comfortable blue Watch for casual wears.",
        },
        {
          id: "79",
          name: "Mens Watch",
          image: require("../assets/images/mens/accessories/watches/watches2.jpg"),
          price: 450,
          originalPrice: 555,
          description: "Comfortable Mens Watch for casual wears.",
        },
      ],
      // Sub-sub-category2
      Glasses: [
        {
          id: "80",
          name: "Black Glasses",
          image: require("../assets/images/mens/accessories/glasses/glasses1.jpg"),
          price: 785,
          originalPrice: 855,
          description: "Elegant black Glasses for casual wears.",
        },
        {
          id: "81",
          name: "Stylish Glasses",
          image: require("../assets/images/mens/accessories/glasses/glasses2.jpg"),
          price: 795,
          originalPrice: 855,
          description: "Elegant Stylish Glasses for casual wears.",
        },
      ],
      // Sub-sub-category2
      Caps: [
        {
          id: "82",
          name: "White Cap",
          image: require("../assets/images/mens/accessories/caps/caps1.jpg"),
          price: 375,
          originalPrice: 455,
          description: "White Cap for casual wears.",
        },
        {
          id: "83",
          name: "Black Cap",
          image: require("../assets/images/mens/accessories/caps/caps2.jpg"),
          price: 349,
          originalPrice: 455,
          description: "Black Cap for casual wears.",
        },
      ],
    },
  },

  // Beauty category
  Beauty: {
    // Sub-category1
    Makeup: [
      {
        id: "84",
        name: "Casual Makeup",
        image: require("../assets/images/beauty/makeup/makeup1.jpg"),
        price: 715,
        originalPrice: 855,
        description: "Casual makeup for daily wears.",
      },
      {
        id: "85",
        name: "Lipstick",
        image: require("../assets/images/beauty/makeup/makeup2.jpg"),
        price: 725,
        originalPrice: 855,
        description: "Long-lasting matte lipstick",
      },
    ],

    // Sub-category2
    Skincare: [
      {
        id: "86",
        name: "Moisturizer",
        image: require("../assets/images/beauty/skincare/skincare1.jpg"),
        price: 390,
        originalPrice: 455,
        description: "Hydrating daily moisturizer.",
      },
      {
        id: "87",
        name: "skincare products",
        image: require("../assets/images/beauty/skincare/skincare2.jpg"),
        price: 390,
        originalPrice: 455,
        description: "Daily skincare products.",
      },
    ],

    // Sub-category3
    Haircare: [
      {
        id: "88",
        name: "Wooden comb",
        image: require("../assets/images/beauty/haircare/haircare1.jpg"),
        price: 512,
        originalPrice: 455,
        description: "Wooden hair comb for daily use.",
      },
      {
        id: "89",
        name: "Wooden hair combs",
        image: require("../assets/images/beauty/haircare/haircare2.jpg"),
        price: 350,
        originalPrice: 455,
        description: "Wooden hair combs for daily use.",
      },
    ],

    //Sub-category4
    Tools: {
      //sub-sub-category1
      "Beauty Tools": [
        {
          id: "90",
          name: "Makeup Brush Set",
          image: require("../assets/images/beauty/tools/beautyTools/beautytools1.jpg"),
          price: 3320,
          originalPrice: 4355,
          description: "Professional makeup brush set.",
        },
        {
          id: "91",
          name: "Makeup Brush",
          image: require("../assets/images/beauty/tools/beautyTools/beautytools2.jpg"),
          price: 3310,
          originalPrice: 4355,
          description: "High-quality Makeup Brushes.",
        },
      ],
      //sub-sub-category2
      "Bathing Accessories": [
        {
          id: "92",
          name: "Bath Accessories",
          image: require("../assets/images/beauty/tools/bathingAccessories/bathing1.jpg"),
          price: 778,
          originalPrice: 855,
          description: "Soft exfoliating bath sponge.",
        },
      ],
    },

    // Sub-category5
    Wigs: [
      {
        id: "93",
        name: "Straight Wig",
        image: require("../assets/images/beauty/wigs/wigs1.jpg"),
        price: 445,
        originalPrice: 555,
        description: "Natural-looking straight wig.",
      },
      {
        id: "94",
        name: "Straighten Natural Wig",
        image: require("../assets/images/beauty/wigs/wigs2.jpg"),
        price: 495,
        originalPrice: 555,
        description: "Natural-looking straight wig.",
      },
    ],

    // Sub-category6
    Foot: [
      {
        id: "95",
        name: "Naia Foot Cream",
        image: require("../assets/images/beauty/foots/foots1.jpg"),
        price: 718,
        originalPrice: 855,
        description: "Moisturizing foot cream.",
      },
      {
        id: "96",
        name: "Foot Cream",
        image: require("../assets/images/beauty/foots/foots2.jpg"),
        price: 818,
        originalPrice: 955,
        description: "Moisturizing foot cream.",
      },
    ],
  },

  // Electronics Category
  Electronics: {
    // Sub-category1
    Mobiles: [
      {
        id: "97",
        name: "iPhone 15",
        image: require("../assets/images/electronics/mobile/mobile1.jpg"),
        price: 8999,
        originalPrice: 9955,
        description: "Apple iPhone 15 with A15 Bionic chip.",
      },
      {
        id: "98",
        name: "iPhone 14",
        image: require("../assets/images/electronics/mobile/mobile2.jpg"),
        price: 7999,
        originalPrice: 8455,
        description: "Apple iPhone 14 with A15 Bionic chip.",
      },
    ],

    // Sub-category2
    Laptops: [
      {
        id: "99",
        name: "MacBook Pro",
        image: require("../assets/images/electronics/laptops/laptops1.jpg"),
        price: 12999,
        originalPrice: 49955,
        description: "Apple MacBook Pro with M2 chip.",
      },
      {
        id: "100",
        name: "Laptop",
        image: require("../assets/images/electronics/laptops/laptops2.jpg"),
        price: 8999,
        originalPrice: 99455,
        description: "Laptop with M2 chip.",
      },
    ],

    // Sub-category3
    "Smart Home": [
      {
        id: "101",
        name: "Bluetooth device",
        image: require("../assets/images/electronics/smartHome/smarthome1.jpg"),
        price: 8299,
        originalPrice: 9455,
        description: "Smart black Bluetooth device.",
      },
      {
        id: "102",
        name: "Black Mick",
        image: require("../assets/images/electronics/smartHome/smarthome2.jpg"),
        price: 8999,
        originalPrice: 9455,
        description: "Smart black mick device",
      },
    ],

    // Sub-category4
    Cameras: [
      {
        id: "103",
        name: "Black Camera",
        image: require("../assets/images/electronics/cameras/cameras1.jpg"),
        price: 8299,
        originalPrice: 9455,
        description: "Digital black camera.",
      },
      {
        id: "104",
        name: "Digital Camera",
        image: require("../assets/images/electronics/cameras/cameras2.jpg"),
        price: 8999,
        originalPrice: 9455,
        description: "Digital black camera.",
      },
    ],

    // Sub-category5
    "Head Phones": [
      {
        id: "105",
        name: "Classic Headphones",
        image: require("../assets/images/electronics/headphones/headphones1.jpg"),
        price: 8299,
        originalPrice: 9455,
        description: "Classic Headphones with extra sound features",
      },
      {
        id: "106",
        name: "Black Headphones",
        image: require("../assets/images/electronics/headphones/headphones2.jpg"),
        price: 8999,
        originalPrice: 9455,
        description: "Black Headphones with extra sound features.",
      },
    ],
  },

  //Groceries Category
  Groceries: {
    // Sub-category1
    Fruits: [
      {
        id: "107",
        name: "Cheery",
        image: require("../assets/images/groceries/fruits/fruits1.jpg"),
        price: 500,
        originalPrice: 655,
        description: "Fresh red cheery, 1kg pack.",
      },
      {
        id: "108",
        name: "Strawberries Pack",
        image: require("../assets/images/groceries/fruits/fruits2.jpg"),
        price: 599,
        originalPrice: 655,
        description: "Fresh red Strawberries, 1kg pack.",
      },
    ],

    // Sub-category2
    Vegetables: [
      {
        id: "109",
        name: "Carrots",
        image: require("../assets/images/groceries/vegetables/vegetables1.jpg"),
        price: 3000,
        originalPrice: 4055,
        description: "Farm fresh Carrots, 1kg.",
      },
      {
        id: "110",
        name: "Mix Vegetables Pack",
        image: require("../assets/images/groceries/vegetables/vegetables2.jpg"),
        price: 500,
        originalPrice: 655,
        description: "Fresh Mix Vegetables, 1kg pack.",
      },
    ],

    // Sub-category3
    Snacks: [
      {
        id: "111",
        name: "KitKat Chocolate",
        image: require("../assets/images/groceries/snacks/snacks1.jpg"),
        price: 333,
        originalPrice: 455,
        description: "Fresh KitKat Chocolate, 1kg.",
      },
      {
        id: "112",
        name: "Mix Snacks",
        image: require("../assets/images/groceries/snacks/snacks2.jpg"),
        price: 500,
        originalPrice: 655,
        description: "Fresh Mix Snacks, 1kg pack.",
      },
    ],

    // Sub-category4
    Beverages: [
      {
        id: "113",
        name: "Apple Juice",
        image: require("../assets/images/groceries/beverages/beverages1.jpg"),
        price: 300,
        originalPrice: 455,
        description: "fresh Apple Juice.",
      },
      {
        id: "114",
        name: "Lemon Juice",
        image: require("../assets/images/groceries/beverages/beverages2.jpg"),
        price: 500,
        originalPrice: 655,
        description: "Fresh Lemon Juice.",
      },
    ],
  },

  // Appliances Category
  Appliances: {
    // Sub-category1
    "Home Appliances": {
      "Home Appliances": [
        {
          id: "115",
          name: "Makeup Brush Set",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 20,
          description: "Professional makeup brush set.",
        },
        {
          id: "116",
          name: "Eyelash Curler",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 10,
          description: "High-quality eyelash curler.",
        },
      ],
      "Vaccums & Floor Care": [
        {
          id: "117",
          name: "Bath Sponge",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 8,
          description: "Soft exfoliating bath sponge.",
        },
        {
          id: "118",
          name: "Shower Cap",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 5,
          description: "Waterproof reusable shower cap.",
        },
      ],

      "Fans & Air Conditioners": [
        {
          id: "119",
          name: "Bath Sponge",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 8,
          description: "Soft exfoliating bath sponge.",
        },
        {
          id: "120",
          name: "Shower Cap",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 5,
          description: "Waterproof reusable shower cap.",
        },
      ],
    },

    // Sub-category3
    "Kitchen Appliances": [
      {
        id: "121",
        name: "Tomatoes",
        image: require("../assets/images/fashion/fashion6.jpg"),
        price: 3,
        description: "Farm fresh tomatoes, 1kg.",
      },
    ],

    // Sub-category4
    Office: {
      "Desk Accessories": [
        {
          id: "122",
          name: "Makeup Brush Set",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 20,
          description: "Professional makeup brush set.",
        },
        {
          id: "123",
          name: "Eyelash Curler",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 10,
          description: "High-quality eyelash curler.",
        },
      ],
      "Office Fueniture": [
        {
          id: "124",
          name: "Bath Sponge",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 8,
          description: "Soft exfoliating bath sponge.",
        },
        {
          id: "125",
          name: "Shower Cap",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 5,
          description: "Waterproof reusable shower cap.",
        },
      ],
    },
  },

  //Sports Category
  Sports: {
    // Sub-category1
    Men: {
      Activewear: [
        {
          id: "126",
          name: "Makeup Brush Set",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 20,
          description: "Professional makeup brush set.",
        },
        {
          id: "127",
          name: "Eyelash Curler",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 10,
          originalPrice: 655,
          description: "High-quality eyelash curler.",
        },
      ],
      "Sports & Outdoor Shoes": [
        {
          id: "128",
          name: "Bath Sponge",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 8,
          description: "Soft exfoliating bath sponge.",
        },
        {
          id: "129",
          name: "Shower Cap",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 5,
          description: "Waterproof reusable shower cap.",
        },
      ],
    },

    // Sub-category2
    Women: {
      Activewear: [
        {
          id: "130",
          name: "Makeup Brush Set",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 20,
          description: "Professional makeup brush set.",
        },
        {
          id: "131",
          name: "Eyelash Curler",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 10,
          description: "High-quality eyelash curler.",
        },
      ],
    },

    // Sub-category2
    Kids: {
      "Desk Accessories": [
        {
          id: "132",
          name: "Makeup Brush Set",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 20,
          description: "Professional makeup brush set.",
        },
        {
          id: "133",
          name: "Eyelash Curler",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 10,
          description: "High-quality eyelash curler.",
        },
      ],
      "Office Fueniture": [
        {
          id: "134",
          name: "Bath Sponge",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 8,
          description: "Soft exfoliating bath sponge.",
        },
        {
          id: "135",
          name: "Shower Cap",
          image: require("../assets/images/fashion/fashion6.jpg"),
          price: 5,
          description: "Waterproof reusable shower cap.",
        },
      ],
    },

    // Sub-category4
    Accessories: [
      {
        id: "136",
        name: "Tomatoes",
        image: require("../assets/images/fashion/fashion6.jpg"),
        price: 3,
        description: "Farm fresh tomatoes, 1kg.",
      },
    ],
  },

  //Books Category
  Books: {
    // Sub-category1
    Life: [
      {
        id: "137",
        name: "life Book",
        image: require("../assets/images/books/life/life1.jpg"),
        price: 544,
        originalPrice: 655,
        description: "Books on life.",
      },
      {
        id: "138",
        name: "life Book",
        image: require("../assets/images/books/life/life2.jpg"),
        price: 555,
        originalPrice: 655,
        description: "Books on life.",
      },
    ],

    // Sub-category2
    "Social sciences": [
      {
        id: "139",
        name: "Social sciences",
        image: require("../assets/images/books/socialSciences/social1.jpg"),
        price: 443,
        originalPrice: 655,
        description: "Social sciences book.",
      },
      {
        id: "140",
        name: "Social sciences",
        image: require("../assets/images/books/socialSciences/social2.jpg"),
        price: 555,
        originalPrice: 655,
        description: "Social sciences book.",
      },
    ],

    // Sub-category3
    "Children's Books": [
      {
        id: "141",
        name: "children's Books",
        image: require("../assets/images/books/childrensBooks/childrens1.jpg"),
        price: 553,
        originalPrice: 655,
        description: "children's Books.",
      },
      {
        id: "142",
        name: "children's Book",
        image: require("../assets/images/books/childrensBooks/childrens2.jpg"),
        price: 555,
        originalPrice: 755,
        description: "children's Books.",
      },
    ],

    // Sub-category4
    Literature: [
      {
        id: "143",
        name: "Literature",
        image: require("../assets/images/books/literature/literature1.jpg"),
        price: 773,
        originalPrice: 855,
        description: "Literature Book.",
      },
      {
        id: "144",
        name: "Literature",
        image: require("../assets/images/books/literature/literature2.jpg"),
        price: 775,
        originalPrice: 855,
        description: "Literature Book.",
      },
    ],
  },
};
