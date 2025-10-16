// A central place for constants
const min_trip_distance = 0.01;

// A reusable function to categorize payment types
function classifyPaymentType(payment_type_column) {
  return `
    CASE
      WHEN ${payment_type_column} = '1' THEN 'Credit Card'
      WHEN ${payment_type_column} = '2' THEN 'Cash'
      ELSE 'Other'
    END`;
}

// Export the constants and function to make them available for import
module.exports = {
  min_trip_distance,
  classifyPaymentType
};