import PreviousSearches from "../Component/PreviousSearches";
import RecipieCard from "../Component/RecipieCard";

 function Recipes(){
    const recipes = [
        {
            title: "Chicken Pan Pizza",
            image:   "/image/img_5.jpg",
            authorImg:  "/cheifs/top1.jpg",
        }, 
        {
            title: "Spaghetti and Meatballs",
            image: "/image/img_6.jpg",
            authorImg: "./cheifs/top2.jpg",
        },
        {
            title: "American Cheese Burger",
            image: "/image/img_3.jpg",
            authorImg: "/cheifs/top3.jpg",
        },
        {
            title: "Mutton Biriyani",
            image: "/image/img_4.jpg",
            authorImg: "/cheifs/top4.jpg",
        },
        
        {
            title: "Japanese Sushi",
            image: "/image/img_5.jpg",
            authorImg: "/cheifs/top5.jpg",
        },
        
        {
            title: "Chicken Pan Pizza",
            image: "/image/img_7.jpg",
            authorImg: "/cheifs/top4.jpg",
        }, 
        {
            title: "Spaghetti and Meatballs",
            image: "/image/img_4.jpg",
            authorImg: "/cheifs/top4.jpg",
        },
        {
            title: "American Cheese Burger",
           image: "/image/img_8.jpg",
            authorImg: "/cheifs/top4.jpg",
        },
        {
            title: "Mutton Biriyani",
            image: "/image/img_6.jpg",
            authorImg: "/cheifs/top4.jpeg",
        },
        {
            title: "Japanese Sushi",
            image: "/image/img_6.jpg",
            authorImg: "/cheifs/top4.jpg",
        },
        {
            title: "American Cheese Burger",
            image: "/image/img_10.jpg",
            authorImg: "/cheifs/top4.jpg",
        },
        {
            title: "Mutton Biriyani",
           image: "/image/img_9.jpg",
            authorImg: "/cheifs/top4.jpg",
        }
    ].sort(() => Math.random() - 0.5)

    return (
        <div>
            <PreviousSearches />
            <div className="recipes-container">
                {/* <RecipeCard /> */}
                {recipes.map((recipe, index) => (
                    <RecipieCard key={index} recipe={recipe} />
                ))}
            </div>
        </div>
    )
}
export default Recipes