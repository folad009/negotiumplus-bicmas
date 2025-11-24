import React from "react";
import DefaultHeader from "../../../../components/DefaultHeader";
import DefaultFooter from "../../../../components/DefaultFooter";
import FieldManagement from "../../_component/CourseCategories/FieldManagement";

const FieldManagementPage = () => {
  return (
    <>
      <DefaultHeader />
      <FieldManagement />
      <DefaultFooter />
    </>
  );
};

export default FieldManagementPage;
