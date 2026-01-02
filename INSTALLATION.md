# EspriMatik - Kurulum Rehberi

## 🚨 Mevcut Durum

✅ **Çalışan:**
- Frontend (Next.js) - http://localhost:3000
- Backend API (Express) - http://localhost:4000
- Kod GitHub'da - https://github.com/ericwizard17/esprimatik

❌ **Eksik:**
- PostgreSQL (Database)
- Redis (Caching)

---

## 📦 Seçenek 1: Manuel Kurulum (Önerilen)

### PostgreSQL Kurulumu

1. **İndir:**
   - https://www.postgresql.org/download/windows/
   - PostgreSQL 16.x Windows installer
   - Yaklaşık 250 MB

2. **Kur:**
   - Installer'ı çalıştır
   - Port: `5432` (default)
   - Password: `password` (veya istediğiniz)
   - Locale: `Turkish, Turkey`

3. **Database Oluştur:**
   ```bash
   # SQL Shell (psql) aç
   # Password gir
   
   CREATE DATABASE esprimatik;
   \q
   ```

4. **Migration Çalıştır:**
   ```bash
   cd "d:\Antigravity projects\esprimatik\api"
   npx prisma migrate dev --name init
   ```

### Redis Kurulumu (Opsiyonel ama Önerilen)

**Seçenek A: Memurai (Windows için Redis)**
1. İndir: https://www.memurai.com/get-memurai
2. Kur ve başlat
3. Default port: 6379

**Seçenek B: WSL ile Redis**
```bash
# PowerShell (Admin)
wsl --install

# Restart bilgisayar

# WSL içinde
sudo apt update
sudo apt install redis-server
redis-server
```

---

## 🐳 Seçenek 2: Docker ile Hızlı Kurulum (En Kolay)

### Gereksinimler
- Docker Desktop for Windows
- İndir: https://www.docker.com/products/docker-desktop/

### Kurulum

1. **Docker Compose Dosyası Oluştur:**
   (Zaten oluşturdum, aşağıda)

2. **Başlat:**
   ```bash
   cd "d:\Antigravity projects\esprimatik"
   docker-compose up -d
   ```

3. **Migration Çalıştır:**
   ```bash
   cd api
   npx prisma migrate dev --name init
   ```

4. **Durdur:**
   ```bash
   docker-compose down
   ```

---

## 🔧 Kurulum Sonrası

### 1. Environment Variables Kontrol

**Backend** (`api/.env`):
```env
PORT=4000
DATABASE_URL="postgresql://postgres:password@localhost:5432/esprimatik"
JWT_SECRET="esprimatik-super-secret-jwt-key-2026"
REDIS_HOST="127.0.0.1"
REDIS_PORT=6379
OPENAI_API_KEY="sk-your-key-here"  # Opsiyonel
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

### 2. Test Et

**Health Check:**
```bash
curl http://localhost:4000/health
```

**Beklenen Yanıt:**
```json
{"status":"ok","timestamp":"2026-01-02T12:00:00.000Z"}
```

**Database Test:**
```bash
cd api
npx prisma studio
```
Browser'da Prisma Studio açılır: http://localhost:5555

### 3. İlk Kullanıcı Oluştur

**API ile:**
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"admin\",\"email\":\"admin@esprimatik.com\",\"password\":\"password123\"}"
```

**Yanıt:**
```json
{
  "success": true,
  "data": {
    "user": {...},
    "token": "eyJhbGc..."
  }
}
```

---

## 🚀 Tam Çalışma Testi

### Terminal 1 - Frontend
```bash
cd "d:\Antigravity projects\esprimatik"
npm run dev
```
✅ http://localhost:3000

### Terminal 2 - Backend
```bash
cd "d:\Antigravity projects\esprimatik\api"
npm run dev
```
✅ http://localhost:4000

### Terminal 3 - Redis (Manuel kurulum ise)
```bash
redis-server
```
✅ Port 6379

### Terminal 4 - PostgreSQL
PostgreSQL service otomatik başlar (Windows Service)

---

## 🐛 Sorun Giderme

### PostgreSQL Bağlantı Hatası
```
Error: Can't reach database server at `localhost:5432`
```

**Çözüm:**
1. PostgreSQL service çalışıyor mu kontrol et:
   - Windows Services → postgresql-x64-16
   - Başlat

2. Port doğru mu:
   ```bash
   netstat -an | findstr 5432
   ```

3. Password doğru mu:
   - `api/.env` dosyasında `DATABASE_URL` kontrol et

### Redis Bağlantı Hatası
```
❌ Redis error: Error: connect ECONNREFUSED
```

**Çözüm:**
1. Redis çalışıyor mu:
   ```bash
   redis-cli ping
   # Yanıt: PONG
   ```

2. Yoksa başlat:
   ```bash
   redis-server
   ```

3. **Geçici Çözüm:** Redis olmadan çalıştır
   - Rate limiting çalışmaz
   - Cache olmaz
   - Ama API çalışır

### Migration Hatası
```
Error: P1001: Can't reach database server
```

**Çözüm:**
1. Database var mı:
   ```sql
   psql -U postgres
   \l
   # esprimatik görünmeli
   ```

2. Yoksa oluştur:
   ```sql
   CREATE DATABASE esprimatik;
   ```

---

## 📝 Sonraki Adımlar

1. ✅ PostgreSQL kur
2. ✅ Redis kur (opsiyonel)
3. ✅ Migration çalıştır
4. ✅ Test kullanıcısı oluştur
5. 🚀 Geliştirmeye başla!

---

## 💡 İpuçları

- **PostgreSQL şifresi:** Basit tut (development için `password` yeterli)
- **Redis:** Yoksa da çalışır, sonra ekle
- **OpenAI API:** AI özellikleri için gerekli, yoksa skip et
- **Prisma Studio:** Database'i görsel olarak yönet

---

## 🆘 Yardım

Sorun yaşarsan:
1. `api/.env` dosyasını kontrol et
2. Services çalışıyor mu bak
3. Logs'lara bak: `npm run dev` output'u
4. GitHub Issues: https://github.com/ericwizard17/esprimatik/issues

**Başarılar! 🎉**
