export default function Footer({ items }) {
  if (!items.length)
    return (
      <p className="stats">Start adding some items to your packing list 🚀</p>
    );

  const numItems = items.length;
  const numPackedItems = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPackedItems / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? `You are packed and ready for the trip ✈️`
          : `💼 You have ${numItems} items in your list and already packed 
        ${numPackedItems} items (${percentage}%)`}
      </em>
    </footer>
  );
}
