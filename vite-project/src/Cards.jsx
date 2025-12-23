import styles from "./components/Cards.module.scss";



function Cards({ tasks }) {
  return (
    <div
      className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 bg-slate-800 border border-blue-500 ${styles.wrapper}`}
    >
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`flex flex-col p-4 m-2 border border-gray-300 ${styles.card}`}
        >
          <p className="text-lg font-medium text-green-50">
            {task.title}
          </p>
          <p className="text-sm text-emerald-50">
            {task.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Cards;
