/**
 * West Bengal Departments organized by sections
 * Used for RTI department listing page
 * Structure matches Telangana/Delhi format for consistent rendering
 */

export interface JammuAndKashmirDepartmentSection {
  category: string;
  items: string[];
}

// Alias for Rajasthan (using same structure as West Bengal)
export type DepartmentSection = JammuAndKashmirDepartmentSection;

export const jammuAndKashmirDepartments: JammuAndKashmirDepartmentSection[] = [
  {
    category: 'RTI West Bengal General Administration Department',
    items: [
      'RTI West Bengal General Administration Department',
      'RTI West Bengal Police Department',
      'RTI West Bengal Law Department',
      'RTI West Bengal Election Department',
    ]},
  {
    category: 'RTI West Bengal Finance Department',
    items: [
      'RTI West Bengal Finance Department',
      'RTI West Bengal Registration & Stamps Department',
    ]},
  {
    category: 'RTI West Bengal Education & Skill Development',
    items: [
      'RTI West Bengal School Education Department',
      'RTI West Bengal Higher Education Department',
      'RTI West Bengal Technical Education & Training Department',
      'RTI West Bengal Youth Services Department',
    ]},
  {
    category: 'RTI West Bengal Health & Medical Services',
    items: [
      'RTI West Bengal Health & Family Welfare Department',
    ]},
  {
    category: 'RTI West Bengal Infrastructure & Development',
    items: [
      'RTI West Bengal Public Works Department',
      'RTI West Bengal Municipal Affairs & Urban Development Department',
      'RTI West Bengal Transport Department',
      'RTI West Bengal Panchayat & Rural Development Department',
    ]},
  {
    category: 'RTI West Bengal Agriculture & Rural Economy',
    items: [
      'RTI West Bengal Fisheries Department',
    ]},
  {
    category: 'RTI West Bengal Industries, Commerce & Tourism',
    items: [
      'RTI West Bengal Tourism Department',
    ]},
  {
    category: 'RTI West Bengal Social Welfare & Employment',
    items: [
      'RTI West Bengal Social Welfare Department',
      'RTI West Bengal Backward Classes Welfare Department',
    ]},
  {
    category: 'RTI West Bengal Information Technology & Culture',
    items: [
      'RTI West Bengal Information Technology & Electronics Department',
    ]}];

// Export for Rajasthan (using West Bengal structure for now)
export const rajasthanDepartments: DepartmentSection[] = jammuAndKashmirDepartments;

