import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from 'kinu';

export function Demo() {
  return (
    <Breadcrumb aria-label="Breadcrumb">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Docs</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem aria-current="page">Current</BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export const code = `<Breadcrumb>...</Breadcrumb>`;

export default {Demo, code};
