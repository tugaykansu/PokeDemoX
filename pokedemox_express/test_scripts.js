curl -X POST http://localhost:3000/register \
    -H "Content-Type: application/json" \
-d '{"username":"alice","password":"1234"}'

curl -X POST http://localhost:3000/login \
    -H "Content-Type: application/json" \
-d '{"username":"alice","password":"1234"}'


curl -X GET http://localhost:3000/dashboard \
    -c cookies.txt -b cookies.txt



curl -X POST http://localhost:3000/logout -c cookies.txt -b cookies.txt

