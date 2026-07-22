import React from "react";
import ReactDOM from "react-dom/client";

/**
 * Header
 * --Logo
 * --Nav Items
 * Body
 * --Seach
 * --RestaurantContainer
 * --ReastaurantCard
 * Footer
 * --Copyrights
 * --Links
 * --Address
 * --Contact
 */

const CDN_URL =
"https://media-assets.swiggy.com/swiggy/image/upload/";

const Header = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img
                   className="logo"
                   src="https://www.logodesign.net/logo/smoking-burger-with-lettuce-3624ld.png"
                   />
            </div>
            <div className="nav-item">
                <ul>
                   <li>Home</li>
                   <li>About Us</li>
                   <li>Contact Us</li>
                   <li>Cart</li>
                </ul>
            </div>
        </div>
    );
};

const RestaurantCard = (props) => {
    const { resData } = props;

    const {cloudinaryImageId, name, cuisines, avgRating, costForTwo, sla} = resData?.info;

    return (
        <div className="res-card" style={{ backgroundColor: "#f0f0f0"}}>
           <img
             className="res-logo"
             alt="res-logo"
             src= {CDN_URL+ cloudinaryImageId}
             />
             <h3>{name}</h3>
             <h4>{cuisines.join(", ")}</h4>
             <h4>{avgRating} stars</h4>
             <h4>{costForTwo}</h4>
             <h4>{sla.deliveryTime} mins</h4>
        </div>
    );
};

const resList = [
    {
        "info": {
            "id": "255801",
            "name": "Great Indian Khichdi by EatFit",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/1/21/6b2ee29a-dca3-4344-a788-9b2c0b888f69_255801.JPG",
            "locality": "6th Block",
            "areaName": "Koramangala",
"costForTwo": "₹200 for two",
"cuisines": [
"Home Food",
"Indian",
"North Indian",
"Healthy Food",
"Snacks",
"Desserts",
"Rajasthani",
"South Indian",
"Maharashtrian",
"Sweets"
],
"avgRating": 4.4,
"veg": true,
"parentId": "319582",
"avgRatingString": "4.4",
"totalRatingsString": "4.7K+",
"promoted": true,
"adTrackingId": "cid=c8c3a7fa-e80f-4a06-81b8-2033add38408~p=4~adgrpid=c8c3a7fa-e80f-4a06-81b8-2033add38408#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=255801~plpr=COLLECTION~eid=5795145f-b273-42f9-b460-bab3e31eeaa9~srvts=1784645076377~collid=83633",
"sla": {
"deliveryTime": 17,
"lastMileTravel": 0.9,
"serviceability": "SERVICEABLE",
"slaString": "15-20 mins",
"lastMileTravelString": "0.9 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-21 22:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
},
{
"imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
"description": "Meals with high protein, low calorie and no added sugar"
},
{
"imageId": "v1695133679/badges/Pure_Veg111.png",
"description": "Serves only 100% vegetarian food, with no non-veg items."
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"textBased": {},
"imageBased": {
"badgeObject": [
{
"attributes": {
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
}
},
{
"attributes": {
"theme": "",
"imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
"description": "Meals with high protein, low calorie and no added sugar"
}
},
{
"attributes": {
"imageId": "v1695133679/badges/Pure_Veg111.png",
"description": "Serves only 100% vegetarian food, with no non-veg items.",
"theme": ""
}
}
]
},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "60% OFF",
"subHeader": "UPTO ₹120",
"logoCtx": {
"text": "BENEFITS"
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"campaignId": "c8c3a7fa-e80f-4a06-81b8-2033add38408",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=255801&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
   "relevance": {
    "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
     "sectionId": "MENU_RETURN_FOOD",
}
},

{
"info": {
"id": "275",
"name": "Mani's Dum Biryani",
"cloudinaryImageId": "xlr4ngepa5gxkugrsdbs",
"locality": "Koramangala",
"areaName": "Koramangala",
"costForTwo": "₹400 for two",
"cuisines": [
"Andhra",
"Biryani"
],
"avgRating": 4.5,
"parentId": "623",
"avgRatingString": "4.5",
"totalRatingsString": "32K+",
"sla": {
"deliveryTime": 25,
"lastMileTravel": 2.1,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "2.1 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-21 23:59:00",
"opened": true
},
"badges": {},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"textBased": {},
"imageBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹40",
"logoCtx": {
"text": "BENEFITS"
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.2",
"ratingCount": "1.6K+"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=275&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
"relevance": {
"type": "RELEVANCE_TYPE_ON_MENU_RETURN",
"sectionId": "MENU_RETURN_FOOD",
},
},

{
"info": {
"id": "288678",
"name": "Home Plate by EatFit",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/1/13/80f676db-4a42-4cd1-b85d-8789c7e15f8c_288678.JPG",
"locality": "6th Block",
"areaName": "Koramangala",
"costForTwo": "₹250 for two",
"cuisines": [
"North Indian",
"Home Food",
"Healthy Food",
"Indian",
"Punjabi",
"South Indian",
"Rajasthani",
"Maharashtrian",
"Snacks",
"Desserts"
],
"avgRating": 4.4,
"parentId": "301197",
"avgRatingString": "4.4",
"totalRatingsString": "2.1K+",
"promoted": true,
"adTrackingId": "cid=5df09892-3507-46e2-862d-db4edac3b481~p=7~adgrpid=5df09892-3507-46e2-862d-db4edac3b481#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=288678~plpr=COLLECTION~eid=88af0d6d-d23e-41b1-a72e-80fbdc247893~srvts=1784645076377~collid=83633",
"sla": {
"deliveryTime": 17,
"lastMileTravel": 0.9,
"serviceability": "SERVICEABLE",
"slaString": "15-20 mins",
"lastMileTravelString": "0.9 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-21 22:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
},
{
"imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
"description": "Meals with high protein, low calorie and no added sugar"
},
{
"imageId": "v1695133679/badges/Pure_Veg111.png",
"description": "Serves only 100% vegetarian food, with no non-veg items."
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"textBased": {},
"imageBased": {
"badgeObject": [
{
"attributes": {
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
}
},
{
"attributes": {
"imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
"description": "Meals with high protein, low calorie and no added sugar",
"theme": ""
}
},
{
"attributes": {
"description": "Serves only 100% vegetarian food, with no non-veg items.",
"theme": "",
"imageId": "v1695133679/badges/Pure_Veg111.png"
}
}
]
},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹149",
"logoCtx": {
"text": "BENEFITS"
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"campaignId": "5df09892-3507-46e2-862d-db4edac3b481",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=288678&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
"relevance": {
  "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
  "sectionId": "MENU_RETURN_FOOD"
}
},

{
"info": {
"id": "18973",
"name": "Nandhana Palace",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/11/21/c16228db-0f86-484e-b3b4-2fb707f22b76_18973.jpg",
"locality": "Koramangala",
"areaName": "Koramangala",
"costForTwo": "₹500 for two",
"cuisines": [
"Biryani",
"Andhra",
"South Indian",
"North Indian"
],
"avgRating": 4.4,
"parentId": "2120",
"avgRatingString": "4.4",
"totalRatingsString": "43K+",
"sla": {
"deliveryTime": 20,
"lastMileTravel": 0.5,
"serviceability": "SERVICEABLE",
"slaString": "15-20 mins",
"lastMileTravelString": "0.5 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-22 02:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
},
{
"imageId": "brand_cards/Badges%202026/35_Best%20in%20Andhra%20Food2026.png",
"description": "Top-rated for Andhra Food, based on user votes."
},
{
"imageId": "brand_cards/Badges%202026/39_Best%20in%20Biryani2026.png",
"description": "Top-rated for Biryani, based on user votes."
},
{
"imageId": "brand_cards/Badges%202026/85_Best%20in%20Corporate2026.png",
"description": "Top-rated for Corporate, based on user votes."
},
{
"imageId": "brand_cards/Badges%202026/86_Best%20in%20Naati%20Style%20Biryani2026.png",
"description": "Top-rated for Naati Style Biryani, based on user votes."
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"textBased": {},
"imageBased": {
"badgeObject": [
{
"attributes": {
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
}
},
{
"attributes": {
"imageId": "brand_cards/Badges%202026/35_Best%20in%20Andhra%20Food2026.png",
"description": "Top-rated for Andhra Food, based on user votes.",
"theme": ""
}
},
{
"attributes": {
"theme": "",
"imageId": "brand_cards/Badges%202026/39_Best%20in%20Biryani2026.png",
"description": "Top-rated for Biryani, based on user votes."
}
},
{
"attributes": {
"theme": "",
"imageId": "brand_cards/Badges%202026/85_Best%20in%20Corporate2026.png",
"description": "Top-rated for Corporate, based on user votes."
}
},
{
"attributes": {
"imageId": "brand_cards/Badges%202026/86_Best%20in%20Naati%20Style%20Biryani2026.png",
"description": "Top-rated for Naati Style Biryani, based on user votes.",
"theme": ""
}
}
]
},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹49",
"logoCtx": {
"text": "BENEFITS"
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.4",
"ratingCount": "10K+"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=18973&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
"relevance": {
"type": "RELEVANCE_TYPE_ON_MENU_RETURN",
"sectionId": "MENU_RETURN_FOOD"
}
},

{
"info": {
"id": "647582",
"name": "Smoky Docky",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/7/10/ced032de-052f-4431-876a-e96965301b15_647582.jpg",
"locality": "Koramangala",
"areaName": "Koramangala",
"costForTwo": "₹250 for two",
"cuisines": [
"Snacks",
"Desserts"
],
"avgRating": 4.5,
"parentId": "189862",
"avgRatingString": "4.5",
"totalRatingsString": "3.1K+",
"promoted": true,
"adTrackingId": "cid=589f9273-05d1-4372-bfe2-7c4370d64a82~p=8~adgrpid=589f9273-05d1-4372-bfe2-7c4370d64a82#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=647582~plpr=COLLECTION~eid=c0103075-9999-4d6e-90f4-6370fa182e3c~srvts=1784645076377~collid=83633",
"sla": {
"deliveryTime": 26,
"lastMileTravel": 1,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "1.0 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-21 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
},
{
"imageId": "brand_cards/Badges%202026/84_Best%20in%20Arabic2026.png",
"description": "Top-rated for Arabic, based on user votes."
}
]
},
"isOpen": true,
"aggregatedDiscountInfoV2": {},
"type": "F",
"badgesV2": {
"entityBadges": {
"textBased": {},
"imageBased": {
"badgeObject": [
{
"attributes": {
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
}
},
{
"attributes": {
"description": "Top-rated for Arabic, based on user votes.",
"theme": "",
"imageId": "brand_cards/Badges%202026/84_Best%20in%20Arabic2026.png"
}
}
]
},
"textExtendedBadges": {}
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.1",
"ratingCount": "372"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"campaignId": "589f9273-05d1-4372-bfe2-7c4370d64a82",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=647582&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
"relevance": {
"type": "RELEVANCE_TYPE_ON_MENU_RETURN",
"sectionId": "MENU_RETURN_FOOD"
}
},

{
"info": {
"id": "340645",
"name": "RNR Biryani - Taste of 1953",
"cloudinaryImageId": "jhdven0c7dkmypffoigf",
"locality": "4th B Block",
"areaName": "Koramangala",
"costForTwo": "₹350 for two",
"cuisines": [
"Biryani",
"South Indian",
"Kebabs"
],
"avgRating": 4.3,
"parentId": "11620",
"avgRatingString": "4.3",
"totalRatingsString": "9.7K+",
"sla": {
"deliveryTime": 16,
"lastMileTravel": 0.5,
"serviceability": "SERVICEABLE",
"slaString": "15-20 mins",
"lastMileTravelString": "0.5 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-22 02:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
},
{
"imageId": "brand_cards/Badges%202026/86_Best%20in%20Naati%20Style%20Biryani2026.png",
"description": "Top-rated for Naati Style Biryani, based on user votes."
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"textBased": {},
"imageBased": {
"badgeObject": [
{
"attributes": {
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
}
},
{
"attributes": {
"imageId": "brand_cards/Badges%202026/86_Best%20in%20Naati%20Style%20Biryani2026.png",
"description": "Top-rated for Naati Style Biryani, based on user votes.",
"theme": ""
}
}
]
},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹40",
"logoCtx": {
"text": "BENEFITS"
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=340645&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
"relevance": {
"type": "RELEVANCE_TYPE_ON_MENU_RETURN",
"sectionId": "MENU_RETURN_FOOD"
}
},

{
"info": {
"id": "85450",
"name": "Sri Dalma",
"cloudinaryImageId": "emnuighwyhhmyqlwyvg8",
"locality": "HSR Layout",
"areaName": "HSR Layout",
"costForTwo": "₹300 for two",
"cuisines": [
"Oriya",
"Biryani",
"Bengali",
"Coastal"
],
"avgRating": 4.3,
"parentId": "13244",
"avgRatingString": "4.3",
"totalRatingsString": "2.6K+",
"promoted": true,
"adTrackingId": "cid=39a4040a-ccba-482e-aed4-8622444fc3a6~p=9~adgrpid=39a4040a-ccba-482e-aed4-8622444fc3a6#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=85450~plpr=COLLECTION~eid=2afd3bcc-e94a-4c69-98eb-c3935418954e~srvts=1784645076377~collid=83633",
"sla": {
"deliveryTime": 49,
"lastMileTravel": 3.7,
"serviceability": "SERVICEABLE",
"slaString": "45-55 mins",
"lastMileTravelString": "3.7 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-21 23:30:00",
"opened": true
},
"badges": {},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"textExtendedBadges": {},
"textBased": {},
"imageBased": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹19",
"logoCtx": {
"text": "BENEFITS"
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "3.8",
"ratingCount": "1.8K+"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"campaignId": "39a4040a-ccba-482e-aed4-8622444fc3a6",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=85450&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
"relevance": {
"type": "RELEVANCE_TYPE_ON_MENU_RETURN",
"sectionId": "MENU_RETURN_FOOD"
}
},

{
"info": {
"id": "241027",
"name": "Namaste",
"cloudinaryImageId": "dtcwa1rxdskp3crqvpr3",
"locality": "3rd Sector",
"areaName": "Hsr Layout",
"costForTwo": "₹100 for two",
"cuisines": [
"South Indian",
"Chinese",
"Thalis"
],
"avgRating": 4.4,
"veg": true,
"parentId": "366271",
"avgRatingString": "4.4",
"totalRatingsString": "40K+",
"promoted": true,
"adTrackingId": "cid=a792ec4e-7200-4b25-830a-30d07fcbd90e~p=0~adgrpid=a792ec4e-7200-4b25-830a-30d07fcbd90e#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=241027~plpr=COLLECTION~eid=15b47aa9-c3a1-4d76-adf1-a15ef5d95cf3~srvts=1784727252859~collid=83633",
"sla": {
"deliveryTime": 40,
"lastMileTravel": 4.5,
"serviceability": "SERVICEABLE",
"slaString": "35-40 mins",
"lastMileTravelString": "4.5 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-23 01:00:00",
"opened": true
},
"badges": {},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"textBased": {},
"imageBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "₹125 OFF",
"subHeader": "ABOVE ₹199",
"discountTag": "FLAT DEAL",
"logoCtx": {
"text": "BENEFITS"
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"campaignId": "a792ec4e-7200-4b25-830a-30d07fcbd90e",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=241027&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
"relevance": {
"type": "RELEVANCE_TYPE_ON_MENU_RETURN",
"sectionId": "MENU_RETURN_FOOD"
}
},

{
"info": {
"id": "588791",
"name": "Goila Butter Chicken",
"cloudinaryImageId": "5e19832da032dd69547565e27104706f",
"locality": "CLUB ROAD",
"areaName": "Koramangala",
"costForTwo": "₹600 for two",
"cuisines": [
"North Indian",
"Biryani",
"Kebabs",
"Desserts"
],
"avgRating": 4.1,
"parentId": "322587",
"avgRatingString": "4.1",
"totalRatingsString": "2.5K+",
"sla": {
"deliveryTime": 23,
"lastMileTravel": 0.3,
"serviceability": "SERVICEABLE",
"slaString": "20-25 mins",
"lastMileTravelString": "0.3 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-22 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
},
{
"imageId": "newg.png",
"description": "Premium gourmet restaurant offering an elevated, high-quality food experience."
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"textBased": {},
"imageBased": {
"badgeObject": [
{
"attributes": {
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
}
},
{
"attributes": {
"description": "Premium gourmet restaurant offering an elevated, high-quality food experience.",
"theme": "",
"imageId": "newg.png"
}
}
]
},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "60% OFF",
"subHeader": "UPTO ₹120",
"logoCtx": {
"text": "BENEFITS"
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "2.8",
"ratingCount": "135"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=588791&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
"relevance": {
"type": "RELEVANCE_TYPE_ON_MENU_RETURN",
"sectionId": "MENU_RETURN_FOOD"
}
},

{
"info": {
"id": "2072",
"name": "Kota Kachori And Falahaar",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/7/26/52e93991-68bd-4b98-a826-ec3542cb7684_2072.jpg",
"locality": "Koramangala",
"areaName": "Koramangala",
"costForTwo": "₹150 for two",
"cuisines": [
"Sweets",
"Beverages",
"Rajasthani",
"Snacks",
"Chaat",
"Desserts"
],
"avgRating": 4.1,
"veg": true,
"parentId": "373582",
"avgRatingString": "4.1",
"totalRatingsString": "127K+",
"promoted": true,
"adTrackingId": "cid=bab56f19-4246-42e6-aad9-7f6d58a059b8~p=1~adgrpid=bab56f19-4246-42e6-aad9-7f6d58a059b8#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=2072~plpr=COLLECTION~eid=2d8953ae-c8f1-4342-ac43-c4ea043c4a9e~srvts=1784727252859~collid=83633",
"sla": {
"deliveryTime": 27,
"lastMileTravel": 1.5,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "1.5 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2026-07-23 00:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "android/static-assets/icons/big_rx.png",
"description": "bolt!"
},
{
"imageId": "v1695133679/badges/Pure_Veg111.png",
"description": "Serves only 100% vegetarian food, with no non-veg items."
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"textBased": {},
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "android/static-assets/icons/big_rx.png"
}
},
{
"attributes": {
"theme": "",
"imageId": "v1695133679/badges/Pure_Veg111.png",
"description": "Serves only 100% vegetarian food, with no non-veg items."
}
}
]
},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹39",
"logoCtx": {
"text": "BENEFITS"
}
},
"orderabilityCommunication": {
"title": {},
"subTitle": {},
"message": {},
"customIcon": {},
"commsStyling": {}
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"mediaType": "ADS_MEDIA_ENUM_IMAGE",
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.2",
"ratingCount": "17K+"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
"campaignId": "bab56f19-4246-42e6-aad9-7f6d58a059b8",
"priceComparisonComms": {}
},
"analytics": {},
"cta": {
"link": "swiggy://menu?restaurant_id=2072&source=collection&query=North%20Indian",
"text": "RESTAURANT_MENU",
"type": "DEEPLINK"
},
"widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food",
"relevance": {
"type": "RELEVANCE_TYPE_ON_MENU_RETURN",
"sectionId": "MENU_RETURN_FOOD"
}
},

{
"info": {
"id": "123456",
"name": "Pizza Paradise",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/17/6def0f0f-9e6c-45c0-b5e6-05af750f27b5_795906.JPG",
"areaName": "Central District",
"costForTwo": "₹400 for two",
"cuisines": [
"Pizza",
"Italian",
"Fast Food"
],
"avgRating": 4.3,
"avgRatingString": "4.3",
"totalRatingsString": "10K+ ratings",
"veg": false,
"sla": {
"deliveryTime": 30,
"lastMileTravel": 3.5,
"slaString": "30 mins"
},
"aggregatedDiscountInfoV3": {
"header": "50% OFF",
"subHeader": "UPTO ₹100"
}
}
},

{
"info": {
"id": "234567",
"name": "Burger Hub",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/18/ba9f1f59-30d5-44de-afad-df6db8471ead_9648.jpg",
"locality": "Park Street",
"areaName": "Downtown",
"costForTwo": "₹300 for two",
"cuisines": [
"Burgers",
"American",
"Fast Food"
],
"avgRating": 4.5,
"avgRatingString": "4.5",
"totalRatingsString": "15K+ ratings",
"veg": false,
"sla": {
"deliveryTime": 25,
"lastMileTravel": 2,
"slaString": "25 mins"
},
"aggregatedDiscountInfoV3": {
"header": "40% OFF",
"subHeader": "UPTO ₹80"
}
}
},

{
"info": {
"id": "567890",
"name": "KFC",
"cloudinaryImageId":  "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/17/7bd350a8-55e7-459b-83a2-e250e670d194_14558.JPG",
"locality": "Commercial Street",
"areaName": "East District",
"costForTwo": "₹350 for two",
"cuisines": [
"Burgers",
"Fast Food",
"Rolls & Wraps",
"American",
"Snacks",
"Beverages"
],
"avgRating": 4.4,
"avgRatingString": "4.4",
"totalRatingsString": "9K+ ratings",
"veg": false,
"sla": {
"deliveryTime": 28,
"lastMileTravel": 2.8,
"slaString": "28 mins"
},
"aggregatedDiscountInfoV3": {
"header": "60% OFF",
"subHeader": "UPTO ₹120"
}
}
},

{
"info": {
"id": "456789",
"name": "Spice Kingdom",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/11/8/731001f1-f1c4-4f5f-849f-79a697cb0b72_390173.jpg",
"locality": "Brigade Road",
"areaName": "City Center",
"costForTwo": "₹500 for two",
"cuisines": [
"Indian",
"North Indian",
"Biryani"
],
"avgRating": 4.2,
"avgRatingString": "4.2",
"totalRatingsString": "12K+ ratings",
"veg": false,
"sla": {
"deliveryTime": 35,
"lastMileTravel": 4,
"slaString": "35 mins"
},
"aggregatedDiscountInfoV3": {
"header": "20% OFF",
"subHeader": "UPTO ₹50"
}
}
},

{
"info": {
"id": "901234",
"name": "Pasta Palace",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/6/24/acfcaacc-edf0-4189-8264-d614d312c0ee_740457.JPG",
"locality": "Koramangala",
"areaName": "Tech Hub",
"costForTwo": "₹450 for two",
"cuisines": [
"Italian",
"Pasta",
"Continental"
],
"avgRating": 4.1,
"avgRatingString": "4.1",
"totalRatingsString": "6K+ ratings",
"veg": false,
"sla": {
"deliveryTime": 32,
"lastMileTravel": 3.8,
"slaString": "32 mins"
},
"aggregatedDiscountInfoV3": {
"header": "45% OFF",
"subHeader": "UPTO ₹90"
}
}
}
];

const Body = () => {
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className="res-container">
                {resList.map((restaurant) => (
                    <RestaurantCard key={restaurant.info.id} resData={restaurant} />
                ))}
            </div>
        </div>
    );
};

const AppLayout = () => {
    return (
        <div className="app">
            <Header />
            <Body />
        </div>
    );
};

 const root = ReactDOM.createRoot(document.getElementById("root"));
 
 root.render(<AppLayout />);
