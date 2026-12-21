import Search from "../../components/table/Search";
import Table from "../../components/table/Table";
import { useAccountServicesTableRows } from "./hooks/useAccountServicesTableRows";

export default function AccountServices() {
  const { trTh, trTd, handleSearch, title } = useAccountServicesTableRows();

  return (
    <div className="table-container">
      <Search handleSearch={handleSearch} name={title} />
      <Table trTh={trTh} trTd={trTd} />
    </div>
  );
}
