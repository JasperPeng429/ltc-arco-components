import { Form, FormInstance } from '@arco-design/web-react';
import React, { memo, useRef } from 'react';
export const EditableContext = React.createContext<{
  getForm?: () => FormInstance;
}>({});

const EditableRow = (props) => {
  const { children, record, className, ...rest } = props;
  const refForm = useRef(null);
  const getForm = () => refForm.current;

  return (
    <EditableContext.Provider
      value={{
        getForm,
      }}
    >
      <Form
        style={{ display: 'table-row' }}
        children={children}
        ref={refForm}
        wrapper="tr"
        wrapperProps={rest}
        className={`${className} editable-row`}
      />
    </EditableContext.Provider>
  );
};

export default memo(EditableRow);
