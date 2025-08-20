
import ActionButtons from './ActionButtons'
type Props = {
    stt: number;
    name: string;
    birth: string;
    gender: string;
    address: string;
};
const Table = ({ stt, name, birth, gender, address }: Props) => {
  return (
    <tr className="hover:bg-gray-50">
      <td className="p-2 border text-center">{stt}</td>
      <td className="p-2 border">{name}</td>
      <td className="p-2 border text-center">{birth}</td>
      <td className="p-2 border text-center">{gender}</td>
      <td className="p-2 border">{address}</td>
      <td className="p-2 border text-center">
        <ActionButtons
          onEdit={() => alert(`Sửa ${name}`)}
          onDelete={() => alert(`Xóa ${name}`)}
        />
      </td>
    </tr>
  );
};
export default Table;