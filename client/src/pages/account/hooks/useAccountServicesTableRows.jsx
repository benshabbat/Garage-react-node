import { useAccountServicesData } from "./useAccountServicesData";

export function useAccountServicesTableRows() {
  const { selectedCar, displayServices, handleSearch } = useAccountServicesData();

  const trTh = (
    <tr>
      <th>title</th>
      <th>description</th>
      <th>price</th>
      <th>paid</th>
      <th>status</th>
    </tr>
  );

  const trTd = displayServices?.map((service) => (
    <tr key={service?._id}>
      <td data-label="Title">{service?.title}</td>
      <td data-label="Description">{service?.description}</td>
      <td data-label="Price">{service?.price}</td>
      <td data-label="Payment Status">{service?.paid ? "Paid" : "Unpaid"}</td>
      <td data-label="Status">
        <div className={`status ${service?.status}`}>{service?.status}</div>
      </td>
    </tr>
  ));

  return {
    trTh,
    trTd,
    handleSearch,
    title: `My Services of Car ${selectedCar?.numberPlate ?? ""}`,
  };
}
