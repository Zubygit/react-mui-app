import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function ProductTable({
  products,
  handleEdit,
  handleDelete,
}) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Image</TableCell>
          <TableCell>Title</TableCell>
          <TableCell>Price</TableCell>
          <TableCell>Category</TableCell>
          <TableCell>Edit</TableCell>
          <TableCell>Delete</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {products.map((product) => (
          <TableRow key={product.id}>
            <TableCell>
              <img
                src={product.images[0]}
                alt={product.title}
                width="60"
              />
            </TableCell>

            <TableCell>{product.title}</TableCell>

            <TableCell>${product.price}</TableCell>

            <TableCell>{product.category?.name}</TableCell>

            <TableCell>
              <IconButton onClick={() => handleEdit(product.id)}>
                <EditIcon color="primary" />
              </IconButton>
            </TableCell>

            <TableCell>
              <IconButton onClick={() => handleDelete(product.id)}>
                <DeleteIcon color="error" />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}