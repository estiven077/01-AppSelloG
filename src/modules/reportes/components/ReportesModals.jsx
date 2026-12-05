import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../../../../styles/Reportes.js";
import DenunciaForm from "./DenunciaForm";
import ReporteForm from "./ReporteForm";

export default function ReportesModals({
  modalMode,
  onCloseFormModal,
  onSubmitRegistro,
  onVerificarInvitado,
  mostrarModalInvitado,
  onCloseInvitadoModal,
  onIrALogin,
  colors,
}) {
  return (
    <>
      <Modal
        visible={modalMode !== null}
        animationType="slide"
        transparent
        onRequestClose={onCloseFormModal}
      >
        <View style={styles.modalBackground}>
          <View
            style={[
              styles.modalContainer,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.modalHeader}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={[styles.modalTitle, { color: colors.textLight }]}>
                  {modalMode === "denuncia"
                    ? "Nueva denuncia"
                    : "Nuevo reporte"}
                </Text>
                <Text
                  style={[styles.modalSubtitle, { color: colors.textMuted }]}
                >
                  {modalMode === "denuncia"
                    ? "Describe la situacion con la mayor precisión posible. La información debe tratarse con responsabilidad."
                    : "Reporta animales perdidos, encontrados o que necesiten ayuda. Los campos con * son obligatorios."}
                </Text>
              </View>
              <TouchableOpacity onPress={onCloseFormModal}>
                <Ionicons name="close" size={27} color={colors.textLight} />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={{ flexShrink: 1 }}
              showsVerticalScrollIndicator
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.modalScrollContent}
            >
              {modalMode === "denuncia" && (
                <>
                  <View
                    style={[
                      styles.card,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <View style={styles.infoRow}>
                      <View style={styles.infoIconWrap}>
                        <Ionicons
                          name="shield-checkmark-outline"
                          size={22}
                          color={colors.activePurple}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text
                          style={[
                            styles.infoTitle,
                            { color: colors.textLight },
                          ]}
                        >
                          Manejo responsable de la información
                        </Text>
                        <Text
                          style={[styles.infoText, { color: colors.textMuted }]}
                        >
                          Comparte unicamente informacion necesaria para atender
                          el caso.
                        </Text>
                      </View>
                    </View>
                  </View>
                  <DenunciaForm
                    onSubmit={onSubmitRegistro}
                    onInvitado={onVerificarInvitado}
                    colors={colors}
                  />
                </>
              )}

              {modalMode === "reporte" && (
                <ReporteForm
                  onSubmit={onSubmitRegistro}
                  onInvitado={onVerificarInvitado}
                  colors={colors}
                />
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal
        visible={mostrarModalInvitado}
        transparent={true}
        animationType="fade"
        onRequestClose={onCloseInvitadoModal}
      >
        <View style={styles.invitadoBackground}>
          <View
            style={[
              styles.invitadoContainer,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Ionicons
              name="lock-closed-outline"
              size={44}
              color={colors.warning}
              style={styles.invitadoIcon}
            />

            <Text style={[styles.invitadoTitle, { color: colors.textLight }]}>
              Acción Restringida
            </Text>

            <Text
              style={[styles.invitadoSubtitle, { color: colors.textMuted }]}
            >
              Debes iniciar sesión o registrarte para poder registrar un caso o
              denuncia en la plataforma.
            </Text>

            <TouchableOpacity
              style={[
                styles.invitadoLoginBtn,
                { backgroundColor: colors.activePurple },
              ]}
              activeOpacity={0.85}
              onPress={onIrALogin}
            >
              <Text style={[styles.invitadoLoginText, { color: "#ffffff" }]}>
                Iniciar Sesión
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.invitadoCancelBtn}
              activeOpacity={0.85}
              onPress={onCloseInvitadoModal}
            >
              <Text
                style={[styles.invitadoCancelText, { color: colors.textMuted }]}
              >
                Tal vez más tarde
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}