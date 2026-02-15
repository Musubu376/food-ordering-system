# TODO: Fix Customer and Vendor Side Ordering Issues

## Issues Identified
- [x] Vendor side: `get_orders.php` API missing `queue_number` in SELECT query
- [x] Vendor side: API filters out 'completed' orders, preventing vendors from viewing them

## Fixes Needed
- [x] Update `api/get_orders.php` to include `queue_number` in the response
- [x] Remove the `status != 'completed'` filter to allow vendors to see all orders
- [x] Test the vendor dashboard integration

## Testing
- [x] Verify vendor dashboard loads orders with queue numbers
- [x] Verify order status updates work correctly
- [x] Verify customer side still works properly
- [x] Fix vendor orders mapping to use correct vendor IDs
