FROM quay.io/wildfly/wildfly:27.0.1.Final-jdk17

# Настройка Postgres драйвера
ENV POSTGRES_VERSION=42.6.0
ENV JBOSS_HOME=/opt/jboss/wildfly

USER root
# Скачиваем драйвер
RUN curl -L https://jdbc.postgresql.org/download/postgresql-$POSTGRES_VERSION.jar -o $JBOSS_HOME/standalone/deployments/postgresql-driver.jar

# Создаем скрипт настройки Datasource
RUN echo "batch" > /tmp/setup.cli && \
    echo "module add --name=org.postgresql --resources=$JBOSS_HOME/standalone/deployments/postgresql-driver.jar --dependencies=javax.api,javax.transaction.api" >> /tmp/setup.cli && \
    echo "/subsystem=datasources/jdbc-driver=postgresql:add(driver-name=postgresql,driver-module-name=org.postgresql,driver-class-name=org.postgresql.Driver)" >> /tmp/setup.cli && \
    echo "data-source add --name=PostgresDS --jndi-name=java:/PostgresDS --driver-name=postgresql --connection-url=jdbc:postgresql://db:5432/web_lab4 --user-name=user --password=password --check-valid-connection-sql=\"SELECT 1\"" >> /tmp/setup.cli && \
    echo "run-batch" >> /tmp/setup.cli

# Применяем настройки
RUN $JBOSS_HOME/bin/jboss-cli.sh --file=/tmp/setup.cli && \
    rm -rf $JBOSS_HOME/standalone/configuration/standalone_xml_history

# Копируем WAR (собранный локально)
COPY build/libs/backend-1.0.war $JBOSS_HOME/standalone/deployments/ROOT.war

USER jboss
CMD ["/opt/jboss/wildfly/bin/standalone.sh", "-b", "0.0.0.0", "-bmanagement", "0.0.0.0"]