function Item({ name, isPacked }) {
  let itemConent = "";
  if (isPacked) {
    itemConent = <span>{name + "✅"}</span>;
  } else {
    itemConent = <span>{name}</span>;
  }
  return <li className="item">{itemConent}</li>;
}

export default function PackingList() {
  return (
    <section>
      <h1>Sally Rides Packing List</h1>
      <ul>
        <Item isPacked={true} name="Space suit" />
        <Item isPacked={true} name="Helmet with a golden leaf" />
        <Item isPacked={false} name="Photo of Tam" />
      </ul>
    </section>
  );
}


// const lang = "javascript";

// const result1 = lang && "javascipt"; // left site turethy hole  right site return korve, Otherwise letf site return korve
// const result2 = lang || "javascipt"; // left site falsy hole  right site return korve, Otherwise letf site return korve
// const result3 = lang ?? "javascipt"; // Nulllish coalishing operator: left site nallish (null or undefined) hole  right site return korve, Otherwise letf site return korve

// console.log(result1)
// console.log(result12)
// console.log(result13)