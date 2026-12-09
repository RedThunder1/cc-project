trap "kill 0" EXIT

echo "Starting backend..."
cd backend && npm run start &

echo "Starting frontend..."
ng serve --host 0.0.0.0

wait
