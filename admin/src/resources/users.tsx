import * as React from 'react';
import {
  List,
  Datagrid,
  TextField,
  EmailField,
  EditButton,
  Edit,
  SimpleForm,
  TextInput,
  Create,
  SelectInput,
} from 'react-admin';

export const UserList = (props: any) => (
  <List {...props}>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="username" />
      <EmailField source="email" />
      <TextField source="role" />
      <EditButton />
    </Datagrid>
  </List>
);

export const UserEdit = (props: any) => (
  <Edit {...props}>
    <SimpleForm>
      <TextInput disabled source="id" />
      <TextInput source="username" />
      <TextInput source="email" />
      <SelectInput source="role" choices={[
        { id: 'user', name: 'User' },
        { id: 'provider', name: 'Provider' },
        { id: 'admin', name: 'Admin' },
      ]} />
      <TextInput source="password" />
    </SimpleForm>
  </Edit>
);

export const UserCreate = (props: any) => (
  <Create {...props}>
    <SimpleForm>
      <TextInput source="username" />
      <TextInput source="email" />
      <SelectInput source="role" choices={[
        { id: 'user', name: 'User' },
        { id: 'provider', name: 'Provider' },
        { id: 'admin', name: 'Admin' },
      ]} />
      <TextInput source="password" />
    </SimpleForm>
  </Create>
);
