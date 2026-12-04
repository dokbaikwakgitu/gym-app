import { Label } from './ui/label';
import { Input } from './ui/input';

function EditItem({ name, label, input, handleChange }) {
  return (
    <>
      <Label className="mb-1">{label}</Label>
      <Input
        name={name}
        value={input.name}
        onChange={(e) => handleChange(e)}
      ></Input>
    </>
  );
}

export default EditItem;
