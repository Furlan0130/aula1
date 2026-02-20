/*Componentes de mensagem de erro 
exibe erros com opção de dispensar 
*/

import React from 'react';
import { View, Text, TouchableOpcaity, StyleSheet} from 'react-native';
import type {ErrorMessageProps} from '../types';

function ErrorMessage({error, onDismiss} :
ErrorMessageProps & {onDismiss?: () => void}) {
    //Não renderiza nada se não houver erro
    if(!error) return null;
}