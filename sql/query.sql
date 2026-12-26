-- SELECT * FROM cars
--     WHERE ( 
--         brand NOT IN ('Ford', 'Triumph', 'Chevrolet', 'Dodge') 
--         OR price < 50000)
--         AND sold IS FALSE;


-- SELECT * FROM cars
--     WHERE color NOT IN ('red', 'blue', 'white')
--     AND brand NOT IN ('Aston Martin', 'Bentley', 'Jaguar')
--     AND sold IS FALSE;

-- SELECT * FROM cars
--     WHERE ((
--         brand = 'Dodge'
--         AND year BETWEEN 1960 AND 1969)
--     OR (
--         brand IN ('Ford', 'Triumph')
--         AND year BETWEEN 1970 AND 1979
--     )) AND sold IS FALSE;



-- ORDER BY

-- SELECT * FROM cars
--     WHERE (
--         condition != 5
--         AND sold IS FALSE
--     ) 
--     ORDER BY condition DESC, price;


-- LIMIT

-- SELECT * FROM cars
--     ORDER BY price DESC
--     LIMIT 1;

-- SELECT * FROM cars
--     WHERE color LIKE '%red%'
--     AND sold IS FALSE
--     ORDER BY price
--     LIMIT 5;

-- Aggregators

-- SELECT COUNT(*) FROM cars
--     WHERE sold IS TRUE;

-- SELECT COUNT(*) FROM cars
--     WHERE sold IS FALSE;

-- SELECT MAX(price) AS max_price FROM cars
--     WHERE sold IS TRUE;

-- SELECT AVG(price) AS avgPrice_bentley FROM cars
--     WHERE brand = 'Bentley';

-- SELECT 
--     CEIL(AVG(price)) AS avg,
--     MAX(price), 
--     MIN(price)  
-- FROM cars
--     WHERE sold IS TRUE;

-- GROUP BY 

-- SELECT brand, count(brand) AS brand_count FROM cars
--     GROUP BY brand;

-- SELECT condition, count(condition) AS condition_count FROM cars
--     GROUP BY condition;

-- SELECT brand, count(brand),CEIL(AVG(price)) AS AVG FROM cars
--     WHERE sold IS FALSE
--     GROUP BY brand;


-- HAVING 

-- SELECT year, count(year) AS car_count,MAX(price), MIN(price) FROM cars
--     WHERE sold IS TRUE
--     GROUP BY year
--     HAVING count(year)>1
--     ORDER BY car_count;



-- SELECT * FROM cars
--     WHERE sold IS FALSE
--     ORDER BY year
--     LIMIT 5;


-- SELECT color, count(color) FROM cars
--     WHERE sold IS FALSE
--     GROUP BY color
--     HAVING count(color) > 2
--     ORDER BY count(color) DESC;

-- SELECT * FROM cars;

-- SELECT * FROM cars
--     WHERE price < 20000
--     ORDER BY price DESC;


-- UPDATE and SET key words

-- UPDATE cars SET 
--     condition = 1, price = 10000
-- WHERE brand = 'Porsche';


-- DELETE and FROM 

DELETE FROM cars
    WHERE sold IS TRUE;