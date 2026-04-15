const SummaryCards = ({ data }) => {
  const totalEmployees = data.length;
  const activeEmployees = data.filter((emp) => emp.isActive).length;

  const avgRating = (
    data.reduce((sum, emp) => sum + emp.performanceRating, 0) / data.length
  ).toFixed(1);

  //Department count
  const deptCount = data.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {});

  const deptSummary = Object.entries(deptCount)
    .map(([dept, count]) => `${dept}: ${count}`)
    .join(", ");

  const cards = [
    { title: "Total Employees", value: totalEmployees },
    { title: "Active Employees", value: activeEmployees },
    { title: "Avg Rating", value: avgRating },
    { title: "Departments", value: deptSummary }
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div className="summary-card" key={card.title}>
          <p>{card.title}</p>
          <h2>{card.value}</h2>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;