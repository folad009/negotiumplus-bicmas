import React from "react";
import DefaultHeader from "../../_component/DefaultHeader";
import DefaultFooter from "../../_component/DefaultFooter";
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
