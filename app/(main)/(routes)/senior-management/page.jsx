import React from "react";
import DefaultHeader from "../../../../components/DefaultHeader";
import DefaultFooter from "../../../../components/DefaultFooter";
import SeniorManagement from "../../_component/CourseCategories/SeniorManagement";

const SeniorManagementPage = () => {
  return (
    <>
      <DefaultHeader />
      <SeniorManagement />
      <DefaultFooter />
    </>
  );
};

export default SeniorManagementPage;