import styled from "styled-components/native";

export const StyledButton = styled.TouchableOpacity<{ variant?: "primary" | "secondary" }>`
  background-color: ${({ variant }) =>
        variant === "secondary" ? "#777" : "#2196F3"};
  padding: 12px 20px;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
`;

export const StyledButtonText = styled.Text<{ variant?: "primary" | "secondary" }>`
  color: ${({ variant }) => (variant === "secondary" ? "#fff" : "#fff")};
  font-weight: 600;
  font-size: 16px;
`;
