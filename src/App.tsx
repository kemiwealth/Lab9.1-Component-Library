import Button from "./components/Button";
import Section from "./components/Section";
import AlertBox from "./components/AlertBox";
import UserProfileCard from "./components/UserProfileCard";
import "./App.css";
import ProductDisplay from "./components/ProductDisplay";

function App() {
  const user = {
    id: "1",
    name: "Kemi Wealth",
    email: "kw@example.com",
    role: "Full Stack Developer",
    avatarUrl: "https://v3.fal.media/files/kangaroo/ktAGXctS2UjQnc7X_pUwK_output.png",
  };

  const handleEdit = (userId: string) => {
  alert(`Editing user with ID: ${userId}`);
  };  

  const product = {
    id: "1",
    name: "Wireless Headphones",
    price: 199.99,
    description: "High-quality wireless headphones with noise cancellation.",
    imageUrl: "https://prnewswire2-a.akamaihd.net/p/1893751/sp/189375100/thumbnail/entry_id/0_mzybaxeb/def_height/2700/def_width/2700/version/100012/type/1",
    inStock: true,
  };

  return (
    <main className="bg-stone-900 text-white p-5 gap-2">
      <h1 className="text-4xl">Component Library</h1>

      <Section title="Section 1">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet alias
          rem veniam, natus perspiciatis placeat eos laudantium voluptatibus
          tempora explicabo illum quidem ipsa accusamus voluptate nulla! Numquam
          similique cumque ipsam!
        </p>
      </Section>

      <Section title="Section 2">
        <h3>Subheader</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quia nostrum
          laborum consectetur dolorum eaque provident sapiente velit pariatur
          officia excepturi quaerat beatae itaque repellat rerum, consequatur
          ullam nihil. Accusamus, omnis?
        </p>
      </Section>

      <Section title="Buttons">
        <div className="grid grid-cols-4 gap-2">
          <Button text="Click me!" />

          <Button
            text="Submit"
            type="submit"
            onClick={() => console.log("Submit")}
          />

          <Button
            text="Reset"
            type="reset"
            onClick={() => console.log("Reset")}
          />

          <Button
            text="Disabled"
            type="reset"
            disabled={true}
            onClick={() => console.log("Disabled")}
          />
        </div>
      </Section>

      <Section title="AlertBox">
        <div className="grid gap-3">
          <AlertBox
            type="success"
            message="Confirmed"
            onClose={() =>
              alert("Well, look at that. Everything’s actually working.")
            }
          >
            <p>successfully. </p>
          </AlertBox>

          <AlertBox
            type="error"
            message="Error"
            onClose={() =>
              alert("Abort mission! The code has feelings too, you know.")
            }
          >
            <p>You broke it!!!!!!</p>
          </AlertBox>

          <AlertBox type="info" message="Info" onClose={() => alert("oops!")}>
            <p>Here’s some info about nothing..</p>
          </AlertBox>

          <AlertBox
            type="warning"
            message="Warning"
            onClose={() => alert("Just Great")}
          >
            <p>Caution! You’re about to do something brave… or dumb. </p>
          </AlertBox>
        </div>
      </Section>

      <Section title="UserProfileCard">
        <div>
          <UserProfileCard user={user} onEdit={handleEdit}></UserProfileCard>
        </div>
      </Section>

      <Section title="ProductDisplay">
        <div>
          <ProductDisplay
            product={product}
            showDescription={true}
            showStockStatus={true}
            onAddToCart={(productId) =>
              alert(`Added product ${productId} to cart`)
            }
          >
            <div className="text-sm text-gray-500">Free shipping available</div>
          </ProductDisplay>
        </div>
      </Section>
    </main>
  );
}

export default App;
