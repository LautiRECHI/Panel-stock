-- Migración 017: sube el file_size_limit del bucket product-images a 20 MB.
-- El cliente valida hasta 15 MB antes de comprimir; el blob resultante (WebP 1600px)
-- suele pesar < 500 KB. El nuevo límite del bucket (20 MB) deja un margen holgado
-- y sigue por debajo del máximo global del servidor (50 MiB en config.toml).
UPDATE storage.buckets
SET file_size_limit = 20971520  -- 20 MB
WHERE id = 'product-images';
