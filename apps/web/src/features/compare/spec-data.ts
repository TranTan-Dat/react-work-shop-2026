/**
 * The mock compare endpoint only returns a handful of rows, while the Figma
 * comparison lists the full spec sheet. These supplemental specs (taken from the
 * design) are merged underneath the API rows; the API wins for any label it returns.
 */
export type SpecSection = { title: string; labels: string[] };

export const specSections: SpecSection[] = [
  {
    title: "General",
    labels: ["Sales Package", "Model Number", "Secondary Material", "Configuration", "Upholstery Material", "Upholstery Color"],
  },
  {
    title: "Product",
    labels: ["Filling Material", "Finish Type", "Adjustable Headrest", "Maximum Load Capacity", "Origin of Manufacture"],
  },
  { title: "Dimensions", labels: ["Width", "Height", "Depth", "Weight", "Seat Height", "Leg Height"] },
  {
    title: "Warranty",
    labels: ["Warranty Summary", "Warranty Service Type", "Covered in Warranty", "Not Covered in Warranty", "Domestic Warranty"],
  },
];

/** Maps the API's row labels onto the design's labels. */
export const apiLabelAliases: Record<string, string> = {
  Material: "Secondary Material",
  Color: "Upholstery Color",
  Warranty: "Warranty Summary",
};

const noDefect = "The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage.";

export const specsByProductId: Record<number, Record<string, string>> = {
  1: {
    "Sales Package": "1 sectional sofa",
    "Model Number": "TFCBLIGRBL6SRHS",
    "Secondary Material": "Solid Wood",
    Configuration: "L-shaped",
    "Upholstery Material": "Fabric + Cotton",
    "Upholstery Color": "Bright Grey & Lion",
    "Filling Material": "Foam",
    "Finish Type": "Bright Grey & Lion",
    "Adjustable Headrest": "No",
    "Maximum Load Capacity": "280 KG",
    "Origin of Manufacture": "India",
    Width: "265.32 cm",
    Height: "76 cm",
    Depth: "167.76 cm",
    Weight: "45 KG",
    "Seat Height": "41.52 cm",
    "Leg Height": "5.46 cm",
    "Warranty Summary": "1 Year Manufacturing Warranty",
    "Warranty Service Type": "For Warranty Claims or Any Product Related Issues Please Email at operations@trevifurniture.com",
    "Covered in Warranty": "Warranty Against Manufacturing Defect",
    "Not Covered in Warranty": noDefect,
    "Domestic Warranty": "1 Year",
  },
  2: {
    "Sales Package": "1 Three Seater, 2 Single Seater",
    "Model Number": "DTUBLIGRBL568",
    "Secondary Material": "Solid Wood",
    Configuration: "L-shaped",
    "Upholstery Material": "Fabric + Cotton",
    "Upholstery Color": "Bright Grey & Lion",
    "Filling Material": "Matte",
    "Finish Type": "Bright Grey & Lion",
    "Adjustable Headrest": "yes",
    "Maximum Load Capacity": "300 KG",
    "Origin of Manufacture": "India",
    Width: "265.32 cm",
    Height: "76 cm",
    Depth: "167.76 cm",
    Weight: "65 KG",
    "Seat Height": "41.52 cm",
    "Leg Height": "5.46 cm",
    "Warranty Summary": "1.2 Year Manufacturing Warranty",
    "Warranty Service Type": "For Warranty Claims or Any Product Related Issues Please Email at support@xyz.com",
    "Covered in Warranty": "Warranty of the product is limited to manufacturing defects only.",
    "Not Covered in Warranty": noDefect,
    "Domestic Warranty": "3 Months",
  },
};

export const reviewCounts: Record<number, number> = { 1: 204, 2: 145 };
