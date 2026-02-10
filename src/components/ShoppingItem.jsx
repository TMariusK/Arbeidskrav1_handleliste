import ShoppingList from "./ShoppingList";

export default function ShoppingItem({handlelisteItems, setHandleliste}){

    return (
        <section>
            {handlelisteItems.map((item) => (
                <ShoppingList key={item.id} title={item.title} content={item.content} id={item.id} setHandleliste={setHandleliste}/>
            ))}
        </section>
    );
}