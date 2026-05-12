# موقع ثابت (HTML/CSS/JS) عبر nginx — مناسب لـ Render Web Service (Docker)
FROM nginx:1.27-alpine

# صورة nginx الرسمية تعالج *.template في هذا المسار بـ envsubst (متغير PORT من Render)
COPY docker/default.conf.template /etc/nginx/templates/default.conf.template

COPY . /usr/share/nginx/html/

# إزالة ما لا يجب أن يُنشر كملفات عامة
RUN rm -rf /usr/share/nginx/html/docker \
    && rm -f /usr/share/nginx/html/Dockerfile /usr/share/nginx/html/.dockerignore

# افتراضي للتشغيل المحلي؛ Render يستبدل PORT تلقائياً
ENV PORT=80

EXPOSE 80
