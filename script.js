function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const result = {};
  for (const [key,value] of params.entries()) {
    result[key] = value;
  }
  return result;
}

const q = getQueryParams();
console.log(q);

$("div").appendChild(document.createTextNode(JSON.stringify(q)));

// table > tr > td | th


function tableCreator(data, row=2, column=2) {
  if (!data) return;

  // const trList = Array(row).fill(0).map()
  const trList = Object.entries(data).map(([k,v])=>create("tr", [create("td", k), create("td", v)]));

  const t = create("table", trList)
  $("div").appendChild(t)
}

tableCreator(q)