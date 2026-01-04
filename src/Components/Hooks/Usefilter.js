import { useState } from "react";

export function Usefilter(dataList, callback) {
  const [query, setquery] = useState("");
  const filteredData = dataList.filter((data) =>
    callback(data).toLowerCase().includes(query)
  );

  return [filteredData, setquery]
}
